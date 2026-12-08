// Feature detection
if (!document.modelContext) {
  alert("Imperative WebMCP not supported in this browser");
} else {
  main();
}

async function main() {
  await document.modelContext.registerTool({
    name: "create_character",
    description:
      "Creates a new role-playing game character and displays its character sheet. The skill, stamina and magic stats are calculated automatically from the chosen race and class.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description:
            "The character's name. Letters and numbers only, 2 to 30 characters, no spaces.",
          minLength: 2,
          maxLength: 30,
          pattern: "^[A-Za-z0-9]+$",
        },
        age: {
          type: "string",
          description:
            "The character's age in years, as a 2 or 3 digit number (for example 25 or 280).",
          minLength: 2,
          maxLength: 3,
          pattern: "^[0-9]+$",
        },
        race: {
          type: "string",
          enum: ["Human", "Elf", "Dwarf"],
          description:
            "The character's race. Elves gain skill and magic but lose stamina; dwarves gain stamina but lose skill and magic.",
        },
        class: {
          type: "string",
          enum: ["Warrior", "Wizard", "Thief"],
          description:
            "The character's class. Warriors favour skill and stamina, wizards favour magic, thieves favour skill.",
        },
        biography: {
          type: "string",
          description:
            "A short biography of the character, 20 to 200 characters.",
          minLength: 20,
          maxLength: 200,
        },
      },
      required: ["name", "age", "race", "class", "biography"],
    },
    outputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        age: { type: "string" },
        race: { type: "string" },
        class: { type: "string" },
        biography: { type: "string" },
        skill: { type: "integer" },
        stamina: { type: "integer" },
        magic: { type: "integer" },
      },
      required: [
        "name",
        "age",
        "race",
        "class",
        "biography",
        "skill",
        "stamina",
        "magic",
      ],
    },
    async execute(input) {
      const get = (id) => document.getElementById(id);
      const form = get("charForm");
      const controls = {
        name: get("name"),
        age: get("age"),
        race: get("race"),
        class: get("cls"),
        biography: get("bio"),
      };

      // Fill in page order, firing the events main.js listens for
      for (const [key, control] of Object.entries(controls)) {
        control.value = String(input[key] ?? "");
        control.dispatchEvent(new Event("input", { bubbles: true }));
        control.dispatchEvent(new Event("change", { bubbles: true }));
      }

      // Built-in validation ignores minlength/maxlength on script-set values,
      // so check those explicitly alongside checkValidity()
      const issues = [];
      for (const [key, control] of Object.entries(controls)) {
        const length = control.value.length;
        if (!control.checkValidity()) {
          issues.push(`${key}: ${control.validationMessage}`);
        } else if (length < control.minLength) {
          issues.push(
            `${key}: must be at least ${control.minLength} characters`,
          );
        } else if (control.maxLength >= 0 && length > control.maxLength) {
          issues.push(
            `${key}: must be at most ${control.maxLength} characters`,
          );
        }
      }
      if (issues.length) {
        throw new Error(`Invalid character. ${issues.join("; ")}`);
      }

      // Runs the page's own submit handler, which fills in the character sheet
      form.requestSubmit();

      return {
        name: controls.name.value,
        age: controls.age.value,
        race: controls.race.value,
        class: controls.class.value,
        biography: controls.biography.value,
        skill: Number(get("skill").value),
        stamina: Number(get("stamina").value),
        magic: Number(get("magic").value),
      };
    },
  });
}
