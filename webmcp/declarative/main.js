// Feature detection
const supportsDeclarativeWebMCP =
  typeof SubmitEvent !== "undefined" && "agentInvoked" in SubmitEvent.prototype;

if (!supportsDeclarativeWebMCP) {
  alert("Declarative WebMCP not supported in this browser");
}

const $ = function (id) {
  return document.getElementById(id);
};
const form = $("charForm");
const f = {
  name: $("name"),
  age: $("age"),
  race: $("race"),
  cls: $("cls"),
  bio: $("bio"),
  skill: $("skill"),
  stamina: $("stamina"),
  magic: $("magic"),
};
const core = [f.name, f.age, f.race, f.cls];

const RACE = {
  Human: { skill: 0, stamina: 0, magic: 0 },
  Elf: { skill: 1, stamina: -2, magic: 1 },
  Dwarf: { skill: -1, stamina: 2, magic: -1 },
};
const CLASS = {
  Warrior: { skill: 1, stamina: 2, magic: -3 },
  Wizard: { skill: -2, stamina: -2, magic: 2 },
  Thief: { skill: 2, stamina: -2, magic: -1 },
};
const BASE = { skill: 6, stamina: 10, magic: 6 };

const ADJART = { Human: "a human", Elf: "an elven", Dwarf: "a dwarven" };
const ADJ = { Human: "Human", Elf: "Elven", Dwarf: "Dwarven" };

let autoBio = ""; // last value we wrote into the biography
let bioEdited = false; // true once the person types their own

function coreValid() {
  return core.every(function (el) {
    return el.checkValidity();
  });
}

function update() {
  if (!coreValid()) {
    f.skill.value = f.stamina.value = f.magic.value = "";
    if (!bioEdited && f.bio.value === autoBio) {
      f.bio.value = "";
      autoBio = "";
    }
    return;
  }
  const r = RACE[f.race.value];
  const c = CLASS[f.cls.value];
  ["skill", "stamina", "magic"].forEach(function (k) {
    f[k].value = BASE[k] + r[k] + c[k];
  });

  if (!bioEdited) {
    autoBio =
      f.name.value +
      " is " +
      ADJART[f.race.value] +
      " " +
      f.cls.value.toLowerCase() +
      " from the village of Silvermane. They have just joined the Adventurer's Guild in hope of fame and fortune.";
    f.bio.value = autoBio;
  }
}

core.forEach(function (el) {
  el.addEventListener("input", update);
  el.addEventListener("change", update);
});
f.bio.addEventListener("input", function () {
  bioEdited = f.bio.value !== autoBio;
});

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
  $("sSub").textContent = ADJ[f.race.value] + " " + f.cls.value.toLowerCase();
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
