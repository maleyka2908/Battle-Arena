// arena.js

// Mərhələ 1: Character — baza sinfi
class Character {
    constructor(name, health, power) {
        this.name = name;
        this.health = health;
        this.power = power;
    }

    // Name Getter / Setter
    get name() {
        return this._name;
    }
    set name(value) {
        if (typeof value !== 'string') {
            throw new TypeError('Name must be a string');
        }
        this._name = value;
    }

    // Health Getter / Setter
    get health() {
        return this._health;
    }
    set health(value) {
        if (typeof value !== 'number') {
            throw new TypeError('Health must be a number');
        }
        this._health = value;
    }

    // Power Getter / Setter
    get power() {
        return this._power;
    }
    set power(value) {
        if (typeof value !== 'number') {
            throw new TypeError('Power must be a number');
        }
        this._power = value;
    }

    describe() {
        return `${this.name} | HP: ${this.health} | Power: ${this.power}`;
    }

    // Mərhələ 3: Character.battle — static metod
    static battle(a, b) {
        // Hər bir qəhrəmanın tipinə uyğun hücum gücünü hesablamaq
        const getAttackPower = (hero) => {
            if (hero instanceof Warrior) {
                return hero.attack();
            } else if (hero instanceof Mage) {
                return hero.castSpell();
            } else if (hero instanceof Archer) {
                return hero.shoot();
            }
            return hero.power; // Baza sinif üçün default
        };

        const powerA = getAttackPower(a);
        const powerB = getAttackPower(b);

        if (powerA > powerB) {
            return `Winner: ${a.name}`;
        } else if (powerB > powerA) {
            return `Winner: ${b.name}`;
        } else {
            return "It's a tie!";
        }
    }

    // Mərhələ 4: Symbol.toPrimitive — bonus
    [Symbol.toPrimitive](hint) {
        if (hint === 'number') {
            return this.health;
        }
        if (hint === 'string' || hint === 'default') {
            return this.describe();
        }
        return null;
    }
}

// Mərhələ 2: Warrior və Mage — inheritance
class Warrior extends Character {
    constructor(name, health, power, shield = 0) {
        super(name, health, power);
        this.shield = shield;
    }

    get shield() {
        return this._shield;
    }
    set shield(value) {
        if (typeof value !== 'number') {
            throw new TypeError('Shield must be a number');
        }
        this._shield = value;
    }

    attack() {
        return this.power + (this.shield / 2);
    }
}

class Mage extends Character {
    constructor(name, health, power, mana = 0) {
        super(name, health, power);
        this.mana = mana;
    }

    get mana() {
        return this._mana;
    }
    set mana(value) {
        if (typeof value !== 'number') {
            throw new TypeError('Mana must be a number');
        }
        this._mana = value;
    }

    castSpell() {
        if (this.mana > 0) {
            // Hər sehrdən sonra mana azala bilər, lakin şərtə əsasən sadəcə yoxlayırıq
            return this.power * 2;
        }
        return 0;
    }
}

// Əlavə tapşırıq: Archer sinfi
class Archer extends Character {
    constructor(name, health, power, arrows = 5) {
        super(name, health, power);
        this.arrows = arrows;
    }

    get arrows() {
        return this._arrows;
    }
    set arrows(value) {
        if (typeof value !== 'number') {
            throw new TypeError('Arrows must be a number');
        }
        this._arrows = value;
    }

    shoot() {
        if (this.arrows > 0) {
            this.arrows--; // Ox sayını azaldırıq
            return this.power;
        }
        return 0;
    }
}

// --- SINAQ / YOXLAMA REJIMI ---

try {
    const g = new Mage('Gandalf', 80, 40); 
    g.mana = 10;

    const a = new Warrior('Aragorn', 100, 30); 
    a.shield = 20;

    const legolas = new Archer('Legolas', 90, 35, 1);

    // Döyüş testi (Mage vs Warrior)
    console.log(Character.battle(g, a)); // Gandalf (40*2=80) vs Aragorn (30+20/2=40) -> Winner: Gandalf

    // Symbol.toPrimitive testi (Şablon sətir və unar plyus)
    console.log(`${a}`, +g); // Aragorn | HP: 100 | Power: 30 80

    // Oxçu sınağı
    console.log(`Legolasın ox sayı: ${legolas.arrows}`);
    console.log(Character.battle(legolas, a)); // Legolas (35) vs Aragorn (40) -> Winner: Aragorn
    console.log(`Atəşdən sonra ox sayı: ${legolas.arrows}`); // Ox bitdi (0)
    console.log(Character.battle(legolas, a)); // Legolas (0) vs Aragorn (40) -> Winner: Aragorn

    // TypeError testi (Yoxlamaq üçün şərhi qaldıra bilərsiniz)
    // g.health = "yüz"; // TypeError: Health must be a number

} catch (error) {
    console.error("Xəta baş verdi:", error.message);
}
