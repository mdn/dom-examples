// Feature detection
if (!document.modelContext) {
  alert("Imperative WebMCP not supported in this browser");
} else {
  main();
}

async function main() {
  // The browser only fires "submit" once built-in validation has passed
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // never submits; output goes to the sheet below

    if (e.agentInvoked) {
      e.respondWith(
        Promise.resolve({
          name: f.name.value,
          age: f.age.value,
          race: f.race.value,
          class: f.cls.value,
          skill: f.skill.value,
          stamina: f.stamina.value,
          magic: f.magic.value,
          biography: f.bio.value,
        }),
      );
    }

    $("sName").textContent = f.name.value;
    $("sSub").textContent = f.race.value + " " + f.cls.value;
    $("sAge").textContent = f.age.value;
    $("sRace").textContent = f.race.value;
    $("sCls").textContent = f.cls.value;
    $("sSkill").textContent = f.skill.value;
    $("sStamina").textContent = f.stamina.value;
    $("sMagic").textContent = f.magic.value;
    $("sBio").textContent = f.bio.value;
    const sheet = $("sheet");
    sheet.hidden = false;
    sheet.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
