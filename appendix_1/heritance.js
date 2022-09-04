class Character {
  constructor(name, weapon) {
    this.name = name;
    this.weapon = weapon;
  }

  attack() {
    return "attack with " + this.weapon;
  }
}

// const fiona = new Elf("Fiona", "ninja stars");
// console.log(fiona);
// const ogre = { ...fiona };

// console.log(fiona === ogre); //false

class Elf extends Character {
  constructor(name, weapon, type) {
    super(name, weapon);
    this.type = type;
  }
}

const dolby = new Elf("Dolby", "cloth", "house");

console.log(dolby);
console.log(dolby.attack());

class Ogre extends Character {
  constructor(name, weapon, color) {
    super(name, weapon);
    this.color = color;
  }

  makeFort() {
    return "strongest fort in the world made";
  }
}

const shrek = new Ogre("Shrek", "club", "green");

console.log(shrek);
console.log(shrek.attack());
console.log(shrek.makeFort());
