import { LEVEL_HEAVY_BELT, LEVEL_ULTIMATE_FLASK, PRICE_DIV } from "../constants.js";
import { CATEGORY, CATEGORY_CUSTOM } from "./category.js";
import { ConditionSet } from "./conditionSet.js";
import { Name } from "./name.js";
import { OPERATOR } from "./operator.js";
import { StringList } from "./stringList.js";

export class NameManager {
	names;

	constructor (...names) {
		this.names = names.reduce((accumulator, name) => {
			if (name instanceof NameManager) accumulator.push(...name.names);
			else accumulator.push(name);
			return accumulator;
		}, []);
	}

	static getCurrencies(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Scroll of Wisdom", 1 / 80).noMap(),
			new Name("Transmutation Shard", 1 / 37),
			new Name("Lesser Jeweller's Orb", 1 / 24),

			new Name("Regal Shard", 1 / 9.9),
			new Name("Artificer's Shard", 1 / 9.17),
			new Name("Orb of Augmentation", 1 / 3.86),
			new Name("Orb of Transmutation", 1 / 3.7),
			new Name("Greater Orb of Augmentation", 1 / 2.2),
			new Name("Greater Orb of Transmutation", 1 / 2.16),

			new Name("Exalted Orb", 1),
			new Name("Regal Orb", 1.01),
			new Name("Artificer's Orb", 1.09),
			new Name("Chance Shard", 1.33),
			new Name("Orb of Alchemy", 1.34),
			new Name("Arcanist's Etcher", 1.8),
			new Name("Greater Jeweller's Orb", 1.85),
			new Name("Blacksmith's Whetstone", 1.85),
			new Name("Armourer's Scrap", 2.47),
			new Name("Glassblower's Bauble", 2.48),
			new Name("Greater Regal Orb", 2.57),
			new Name("Gemcutter's Prism", 3.13),
			new Name("Vaal Orb", 5.17),
			new Name("Greater Exalted Orb", 5.48),

			new Name("Orb of Chance", 13.3),
			new Name("Chaos Orb", 14.7),
			new Name("Perfect Orb of Transmutation", 21.1),
			new Name("Perfect Regal Orb", 22.5),
			new Name("Greater Chaos Orb", 42.7),
			new Name("Perfect Orb of Augmentation", 75.6),
			new Name("Orb of Annulment", PRICE_DIV / 2.7),
			new Name("Perfect Jeweller's Orb", PRICE_DIV / 2.4),

			new Name("Divine Orb", PRICE_DIV),
			new Name("Perfect Exalted Orb", 2.05 * PRICE_DIV),
			new Name("Perfect Chaos Orb", 2.45 * PRICE_DIV),
			new Name("Fracturing Orb", 2.63 * PRICE_DIV),
			new Name("Hinekora's Lock", 384 * PRICE_DIV),
			new Name("Mirror of Kalandra", 2098 * PRICE_DIV),
		).value(min, max);
	}

	static getEssences1(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Lesser Essence of the Mind", 1 / 4.33), // Unreliable price, only 2 sold recently
			new Name("Lesser Essence of Ruin", 1 / 2), // Unreliable price, kept old one as poe.ninja's 18 comes from less than 1 sale
			new Name("Lesser Essence of Enhancement", 1 / 1.6),
			new Name("Lesser Essence of Ice", 1 / 1.3), // Unreliable price, only 2 sold recently
			new Name("Lesser Essence of Insulation", 1 / 1.26),
			new Name("Lesser Essence of Battle", 1 / 1.25), // Unreliable price, only 1 sold recently
			new Name("Lesser Essence of Thawing", 1 / 1.1),
			new Name("Lesser Essence of Sorcery", 1 / 1.07),

			new Name("Lesser Essence of Flames", 1), // Unreliable price, only 1 sold recently
			new Name("Lesser Essence of the Infinite", 1.42),
			new Name("Lesser Essence of the Body", 1.51),
			new Name("Lesser Essence of Grounding", 1.62),
			new Name("Lesser Essence of Command", 1.74), // Unreliable price, only 6 sold recently
			new Name("Lesser Essence of Alacrity", 2.54), // Unreliable price, only 2 sold recently
			new Name("Lesser Essence of Seeking", 3.47), // Unreliable price, only 8 sold recently
			new Name("Lesser Essence of Haste", 4.7),
			new Name("Lesser Essence of Electricity", 4.97),
			new Name("Lesser Essence of Opulence", 6.57), // Unreliable price, only 7 sold recently

			new Name("Lesser Essence of Abrasion", 13.2),
		).value(min, max);
	}

	static getEssences2(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Essence of the Mind", 1 / 2), // Unreliable price, only 2 sold recently
			new Name("Essence of Battle", 1 / 1.89), // Unreliable price, only 3 sold recently

			new Name("Essence of Ice", 1), // Unreliable price, only 6 sold recently
			new Name("Essence of Alacrity", 1.04), // Unreliable price, only 4 sold recently
			new Name("Essence of Flames", 1.68), // Unreliable price, only 8 sold recently
			new Name("Essence of Seeking", 1.86), // Unreliable price, only 6 sold recently
			new Name("Essence of the Infinite", 1.92), // Unreliable price, only 4 sold recently
			new Name("Essence of Grounding", 2.43),
			new Name("Essence of Insulation", 2.74),
			new Name("Essence of Enhancement", 3.26),
			new Name("Essence of Thawing", 3.56),
			new Name("Essence of Ruin", 4.15),
			new Name("Essence of Electricity", 4.27),
			new Name("Essence of Sorcery", 5.69),
			new Name("Essence of Haste", 6.52),
			new Name("Essence of Command", 6.75), // Unreliable price, only 7 sold recently
			new Name("Essence of the Body", 8.5),

			new Name("Essence of Abrasion", 25),
			new Name("Essence of Opulence", 74.2),
		).value(min, max);
	}

	static getEssences3(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Greater Essence of the Mind", 1 / 9.71),
			new Name("Greater Essence of Battle", 1 / 6.19),
			new Name("Greater Essence of Ice", 1 / 4),
			new Name("Greater Essence of Flames", 1 / 3.35),
			new Name("Greater Essence of Alacrity", 1 / 3.07),
			new Name("Greater Essence of the Body", 1 / 2.65),
			new Name("Greater Essence of Enhancement", 1 / 2),
			new Name("Greater Essence of Electricity", 1 / 1.91),
			new Name("Perfect Essence of Insulation", 1 / 1.75),
			new Name("Perfect Essence of Ruin", 1 / 1.31),
			new Name("Greater Essence of the Infinite", 1 / 1.29),
			new Name("Greater Essence of Sorcery", 1 / 1.17),
			new Name("Perfect Essence of the Body", 1 / 1.17),
			new Name("Perfect Essence of Alacrity", 1 / 1.11),
			new Name("Greater Essence of Seeking", 1 / 1.05),

			new Name("Perfect Essence of Thawing", 1.15),
			new Name("Greater Essence of Insulation", 1.2),
			new Name("Greater Essence of Thawing", 1.2),
			new Name("Perfect Essence of Sorcery", 1.26),
			new Name("Greater Essence of Grounding", 1.3),
			new Name("Greater Essence of Command", 1.58),
			new Name("Perfect Essence of Seeking", 1.87),
			new Name("Greater Essence of Abrasion", 2.39),
			new Name("Perfect Essence of the Mind", 2.91),
			new Name("Perfect Essence of Ice", 3.06),
			new Name("Perfect Essence of the Infinite", 3.11),
			new Name("Perfect Essence of Flames", 3.24),
			new Name("Perfect Essence of Electricity", 3.47),
			new Name("Perfect Essence of Abrasion", 3.9),
			new Name("Greater Essence of Ruin", 4.36),
			new Name("Perfect Essence of Command", 5.71),
			new Name("Greater Essence of Haste", 7.32),
			new Name("Perfect Essence of Grounding", 7.47),

			new Name("Perfect Essence of Enhancement", 13.2),
			new Name("Perfect Essence of Opulence", 22.4),
			new Name("Perfect Essence of Haste", 26.4),
			new Name("Perfect Essence of Battle", 31.1),
			new Name("Greater Essence of Opulence", 33.3),
		).value(min, max);
	}

	static getEssences4(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Essence of the Abyss", 14.1),
			new Name("Essence of Delirium", 18.6),
			new Name("Essence of Insanity", 34),
			new Name("Essence of Hysteria", 219),
			new Name("Essence of Horror", 288),
		).value(min, max);
	}

	static getAbyss1(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Gnawed Rib", 4.38),
			new Name("Gnawed Jawbone", 4.43),
			new Name("Gnawed Collarbone", 7.65),
		).value(min, max);
	}
	static getAbyss2(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Preserved Jawbone", 3.29),
			new Name("Preserved Rib", 5.47),

			new Name("Preserved Collarbone", 47.4),
			new Name("Preserved Cranium", 65.7),
		).value(min, max);
	}
	static getAbyss3(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Ancient Rib", 1.83 * PRICE_DIV),
			new Name("Ancient Collarbone", 2.32 * PRICE_DIV),
			new Name("Ancient Jawbone", 5.4 * PRICE_DIV),
		).value(min, max);
	}

	static getEmotions(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Diluted Liquid Ire", 1 / 3.26),
			new Name("Diluted Liquid Guilt", 1 / 1.15),

			new Name("Diluted Liquid Greed", 1.51),
			new Name("Liquid Envy", 6.59),
			new Name("Liquid Paranoia", 6.65),

			new Name("Liquid Disgust", 21.6),
			new Name("Liquid Despair", 63.3),
			new Name("Concentrated Liquid Fear", 198),

			new Name("Concentrated Liquid Suffering", 1.55 * PRICE_DIV),
			new Name("Concentrated Liquid Isolation", 5.34 * PRICE_DIV),
		).value(min, max);
	}

	static getCatalysts(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Carapace Catalyst", 4.31), // Defence
			new Name("Uul-Netol's Catalyst", 5.32), // Physical
			new Name("Neural Catalyst", 5.66), // Mana
			new Name("Skittering Catalyst", 6.47), // Speed

			new Name("Chayula's Catalyst", 10.3), // Chaos
			new Name("Adaptive Catalyst", 12.5), // Attribute
			new Name("Tul's Catalyst", 13), // Cold
			new Name("Flesh Catalyst", 13.1), // Life
			new Name("Esh's Catalyst", 14.8), // Lightning
			new Name("Xoph's Catalyst", 23.3), // Fire
			new Name("Sibilant Catalyst", 42.6), // Caster
			new Name("Reaver Catalyst", 102), // Attack
		).value(min, max);
	}

	static getSplinters(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Breach Splinter", 1 / 1.02),

			new Name("Simulacrum Splinter", 11.6),
		).value(min, max);
	}

	static getExpedition(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Verisium", 1 / 37.3),

			new Name("Runic Alloy", 19.8),
		).value(min, max);
	}

	static getOmens(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Omen of Gambling", 1 / 2.27),
			new Name("Omen of Refreshment", 1 / 1.64),

			new Name("Omen of Resurgence", 3.78),
			new Name("Omen of Greater Exaltation", 4.18),
			new Name("Omen of Answered Prayers", 5.42), // Unreliable price, only 4 sold recently
			new Name("Omen of the Ancients", 6.23),
			new Name("Omen of Dextral Exaltation", 9.03),

			new Name("Omen of Bartering", 10.8),
			new Name("Omen of Sinistral Exaltation", 14.3),
			new Name("Omen of Catalysing Exaltation", 24.9),
			new Name("Omen of Amelioration", 37.4),
			new Name("Omen of the Blessed", 52.3),
			new Name("Omen of Sinistral Crystallisation", 52.5),
			new Name("Omen of Dextral Crystallisation", 56),
			new Name("Omen of Reinforcements", 66.3),
			new Name("Omen of Sanctification", 170),

			new Name("Omen of Secret Compartments", 1.5 * PRICE_DIV),
			new Name("Omen of the Hunt", 2.71 * PRICE_DIV),
			new Name("Omen of Whittling", 3.83 * PRICE_DIV),
			new Name("Omen of Dextral Erasure", 4.52 * PRICE_DIV),
			new Name("Omen of Dextral Annulment", 4.71 * PRICE_DIV),
			new Name("Omen of Sinistral Erasure", 5.18 * PRICE_DIV),
			new Name("Omen of Sinistral Annulment", 5.38 * PRICE_DIV),
			new Name("Omen of Chance", 8.98 * PRICE_DIV),
		).value(min, max);
	}
	static getOmensAbyss(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Omen of the Sovereign", 1 / 2.15), // Ulaman
			new Name("Omen of the Liege", 1 / 1.37), // Amanamu

			new Name("Omen of the Blackblooded", 9.99), // Kurgal

			new Name("Omen of Putrefaction", 11.7),
			new Name("Omen of Dextral Necromancy", 70),
			new Name("Omen of Sinistral Necromancy", 140),

			new Name("Omen of Abyssal Echoes", 2.29 * PRICE_DIV),
			new Name("Omen of Light", 15.3 * PRICE_DIV),
		).value(min, max);
	}

	static getUncut(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Uncut Skill Gem (Level 18)", 1 / 6.44),
			new Name("Uncut Support Gem (Level 1)", 1 / 4.94),
			new Name("Uncut Skill Gem (Level 17)", 1 / 4.37),
			new Name("Uncut Skill Gem (Level 13)", 1 / 2.32),
			new Name("Uncut Skill Gem (Level 14)", 1 / 2.09),
			new Name("Uncut Skill Gem (Level 12)", 1 / 1.79),
			new Name("Uncut Support Gem (Level 2)", 1 / 1.68),
			new Name("Uncut Skill Gem (Level 6)", 1 / 1.49),
			new Name("Uncut Skill Gem (Level 4)", 1 / 1.32),
			new Name("Uncut Skill Gem (Level 15)", 1 / 1.26),
			new Name("Uncut Skill Gem (Level 16)", 1 / 1.25),
			new Name("Uncut Skill Gem (Level 9)", 1 / 1.06),

			new Name("Uncut Skill Gem (Level 3)", 1.31),
			new Name("Uncut Skill Gem (Level 11)", 2.14),
			new Name("Uncut Skill Gem (Level 10)", 2.41),
			new Name("Uncut Skill Gem (Level 2)", 2.66),
			new Name("Uncut Spirit Gem (Level 6)", 3.51),
			new Name("Uncut Support Gem (Level 3)", 3.72),
			new Name("Uncut Spirit Gem (Level 12)", 3.87),
			new Name("Uncut Skill Gem (Level 5)", 4.07),
			new Name("Uncut Support Gem (Level 4)", 4.55),
			new Name("Uncut Skill Gem (Level 8)", 5.51),
			new Name("Uncut Spirit Gem (Level 10)", 5.59),
			new Name("Uncut Support Gem (Level 5)", 6.18),
			new Name("Uncut Spirit Gem (Level 13)", 6.35),
			new Name("Uncut Spirit Gem (Level 5)", 7.76),
			new Name("Uncut Spirit Gem (Level 18)", 8.87),
			new Name("Uncut Spirit Gem (Level 17)", 9.16),

			new Name("Uncut Spirit Gem (Level 11)", 10),
			new Name("Uncut Skill Gem (Level 7)", 11.1),
			new Name("Uncut Skill Gem (Level 1)", 11.4),
			new Name("Uncut Spirit Gem (Level 7)", 15.5),
			new Name("Uncut Skill Gem (Level 19)", 17.4),
			new Name("Uncut Spirit Gem (Level 4)", 31.6),
			new Name("Uncut Spirit Gem (Level 19)", 44.9),
			new Name("Uncut Spirit Gem (Level 14)", 56.9),
			new Name("Uncut Spirit Gem (Level 16)", 68.5),
			new Name("Uncut Spirit Gem (Level 15)", 69.1),
			new Name("Uncut Spirit Gem (Level 9)", 132),

			new Name("Uncut Spirit Gem (Level 8)", 1.42 * PRICE_DIV),
			new Name("Uncut Skill Gem (Level 20)", 3.03 * PRICE_DIV),
			new Name("Uncut Spirit Gem (Level 20)", 3.09 * PRICE_DIV),
		).value(min, max);
	}
	static getLineage(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Arjun's Medal", 1 / 1.06),
			new Name("Varashta's Blessing", 1 / 1.04), // Unreliable price, only 4 sold recently

			new Name("Kulemak's Dominion", 1), // Unreliable price, only 2 sold recently
			new Name("Tawhoa's Tending", 1),
			new Name("Kurgal's Leash", 1.54),
			new Name("Tacati's Ire", 1.59),
			new Name("Vilenta's Propulsion", 2.92),
			new Name("Ratha's Assault", 2.93),
			new Name("Romira's Requital", 3.65),
			new Name("Arakaali's Lust", 4.05),
			new Name("Paquate's Pact", 6.76),
			new Name("Daresso's Passion", 7.03),
			new Name("Einhar's Beastrite", 7.82),
			new Name("Ailith's Chimes", 9.33),

			new Name("Uruk's Smelting", 12.5),
			new Name("Zarokh's Refrain", 14.8),
			new Name("Dominus' Grasp", 26.5),
			new Name("Kalisa's Crescendo", 27.9),
			new Name("Ahn's Citadel", 32.9),
			new Name("Atziri's Allure", 41.6),
			new Name("Tecrod's Revenge", 52.4),
			new Name("Kaom's Madness", 68.2),
			new Name("Doedre's Undoing", 85.5),
			new Name("Arbiter's Ignition", 86.8),
			new Name("Ixchel's Torment", 86.8),
			new Name("Sione's Temper", 91.8),
			new Name("Garukhan's Resolve", 259),

			new Name("Uhtred's Omen", 13.2 * PRICE_DIV),
			new Name("Esh's Radiance", 13.7 * PRICE_DIV),
			new Name("Rakiata's Flow", 21.8 * PRICE_DIV),
			new Name("Uhtred's Augury", 27.8 * PRICE_DIV),
			new Name("Atalui's Bloodletting", 31.3 * PRICE_DIV),
			new Name("Xoph's Pyre", 33.8 * PRICE_DIV),
			new Name("Tul's Stillness", 36.9 * PRICE_DIV),
			new Name("Uhtred's Exodus", 54.8 * PRICE_DIV),
			new Name("Rigwald's Ferocity", 69.5 * PRICE_DIV),
			new Name("Dialla's Desire", 123 * PRICE_DIV),
			new Name("Uul-Netol's Embrace", 166 * PRICE_DIV),
		).value(min, max);
	}

	static getRunes1(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Lesser Mind Rune", 1 / 2.45),
			new Name("Lesser Rebirth Rune", 1 / 1.43), // Unreliable price, only 7 sold recently
			new Name("Lesser Desert Rune", 1 / 1.07),

			new Name("Lesser Storm Rune", 2.32),
			new Name("Lesser Inspiration Rune", 2.88), // Unreliable price, only 7 sold recently
			new Name("Lesser Glacial Rune", 2.98),
			new Name("Lesser Resolve Rune", 4.28),
			new Name("Lesser Adept Rune", 5.21),
			new Name("Lesser Stone Rune", 7.13), // Unreliable price, only 4 sold recently
			new Name("Lesser Iron Rune", 7.88),
			new Name("Lesser Robust Rune", 8.31),

			new Name("Lesser Body Rune", 11.3),
		).value(min, max);
	}
	static getRunes2(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Stone Rune", 1 / 1.13),
			new Name("Mind Rune", 1 / 1.09),

			new Name("Inspiration Rune", 1.75),
			new Name("Rebirth Rune", 1.96), // Unreliable price, only 8 sold recently
			new Name("Desert Rune", 1.96),
			new Name("Resolve Rune", 3.89),
			new Name("Adept Rune", 4.57),
			new Name("Glacial Rune", 5.16),
			new Name("Storm Rune", 5.84),
			new Name("Robust Rune", 7.8),

			new Name("Body Rune", 12.2),
			new Name("Iron Rune", 21.3),
		).value(min, max);
	}
	static getRunes3(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Greater Stone Rune", 1 / 5.12),
			new Name("Greater Inspiration Rune", 1 / 2.3),
			new Name("Greater Mind Rune", 1 / 1.93),
			new Name("Greater Desert Rune", 1 / 1.41),
			new Name("Greater Rebirth Rune", 1 / 1.38),
			new Name("Greater Glacial Rune", 1 / 1.24),

			new Name("Greater Storm Rune", 1.23),
			new Name("Greater Resolve Rune", 1.24),
			new Name("Greater Adept Rune", 1.55),
			new Name("Greater Iron Rune", 2.97),
			new Name("Greater Body Rune", 3.18),
			new Name("Greater Robust Rune", 6.92),
		).value(min, max);
	}
	static getRunes4(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Thane Myrk's Rune of Summer", 1.22),
			new Name("Thane Leld's Rune of Spring", 1.39),
			new Name("Farrul's Rune of Grace", 1.78),
			new Name("Craiceann's Rune of Recovery", 2),
			new Name("Lady Hestra's Rune of Winter", 2.2),
			new Name("Thane Girt's Rune of Wildness", 2.41),
			new Name("Thane Grannell's Rune of Mastery", 3.49),
			new Name("Saqawal's Rune of Memory", 4.23),
			new Name("Fenumus' Rune of Spinning", 5.19),
			new Name("Fenumus' Rune of Draining", 5.29),
			new Name("The Greatwolf's Rune of Claws", 5.47),
			new Name("Saqawal's Rune of Erosion", 6.9),
			new Name("The Greatwolf's Rune of Willpower", 8.4),
			new Name("Farrul's Rune of the Hunt", 8.92),

			new Name("Courtesan Mannan's Rune of Cruelty", 10.8),
			new Name("Craiceann's Rune of Warding", 21.4),
			new Name("Fenumus' Rune of Agony", 21.5),
			new Name("Saqawal's Rune of the Sky", 24.3),
			new Name("Countess Seske's Rune of Archery", 24.7),
			new Name("Greater Rune of Tithing", 43.9),
			new Name("Hedgewitch Assandra's Rune of Wisdom", 45),
			new Name("Farrul's Rune of the Chase", 57.8),
			new Name("Greater Rune of Nobility", 76.4),
			new Name("Greater Rune of Leadership", 228),

			new Name("Greater Rune of Alacrity", 3.42 * PRICE_DIV),
		).value(min, max);
	}

	static getAugments(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Cat Idol", 1.19),
			new Name("Wolf Idol", 1.68),
			new Name("Stag Idol", 1.82),
			new Name("Owl Idol", 2.95),
			new Name("Snake Idol", 3.11),
			new Name("Boar Idol", 3.45),
			new Name("Cholotl's Soul Core of War", 4.97),
			new Name("Xipocado's Soul Core of Dominion", 5.46),
			new Name("Bear Idol", 5.94),
			new Name("Uromoti's Soul Core of Attenuation", 7.1),
			new Name("Citaqualotl's Soul Core of Foulness", 7.78),
			new Name("Tacati's Soul Core of Affliction", 8.68),
			new Name("Topotante's Soul Core of Dampening", 8.81),
			new Name("Idol of Grold", 9.07),
			new Name("Atmohua's Soul Core of Retreat", 9.17),
			new Name("Hayoxi's Soul Core of Heatproofing", 9.37),

			new Name("Ox Idol", 10),
			new Name("Estazunti's Soul Core of Convalescence", 11.4),
			new Name("Zalatl's Soul Core of Insulation", 16.8),
			new Name("Idol of Thruldana", 18.7),
			new Name("Guatelitzi's Soul Core of Endurance", 21.9),
			new Name("Soul Core of Opiloti", 24.5),
			new Name("Soul Core of Tzamoto", 24.6),
			new Name("Soul Core of Xopec", 25),
			new Name("Soul Core of Topotante", 25.5),
			new Name("Soul Core of Cholotl", 25.8),
			new Name("Idol of Egrin", 26.4),
			new Name("Soul Core of Zalatl", 27.2),
			new Name("Soul Core of Puhuarte", 28.6),
			new Name("Soul Core of Atmohua", 29.4),
			new Name("Soul Core of Ticaba", 35.3),
			new Name("Soul Core of Zantipi", 39.4),
			new Name("Fox Idol", 44.4),
			new Name("Xopec's Soul Core of Power", 52.7),
			new Name("Idol of Maxarius", 59.6),
			new Name("Soul Core of Citaqualotl", 62.5),
			new Name("Idol of Eeshta", 79.5),
			new Name("Soul Core of Tacati", 103),
			new Name("Soul Core of Quipolatl", 107),
			new Name("Rabbit Idol", 121),
			new Name("Primate Idol", 195),
			new Name("Kurgal's Gaze", 234),
			new Name("Soul Core of Jiquani", 293),
			new Name("Quipolatl's Soul Core of Flow", 0.987 * PRICE_DIV),

			new Name("Idol of Sirrius", 1.21 * PRICE_DIV),
			new Name("Soul Core of Azcapa", 1.42 * PRICE_DIV),
			new Name("Tzamoto's Soul Core of Ferocity", 3.43 * PRICE_DIV),
			new Name("Idol of Ralakesh", 6.1 * PRICE_DIV),
			new Name("Amanamu's Gaze", 6.59 * PRICE_DIV),
			new Name("Opiloti's Soul Core of Assault", 6.6 * PRICE_DIV),
			new Name("Ulaman's Gaze", 6.65 * PRICE_DIV),
			new Name("Tecrod's Gaze", 23.6 * PRICE_DIV),
		).value(min, max);
	}

	static getGear(cOrStringList = null, valueMin = undefined, valueMax = undefined, dropLevel = null, dropLevelOperator = undefined) {
		let categories = cOrStringList;
		if (cOrStringList instanceof ConditionSet) {
			if (cOrStringList.category === null) categories = null;
			else categories = cOrStringList.category.value;
		}

		// BiS ilvl base prices
		let nameManager = new NameManager(
			// https://poe2db.tw/us/Sceptres#SceptresItem
			new Name("Stoic Sceptre", 9, CATEGORY.SCEPTRE, 6), // Discipline
			new Name("Shrine Sceptre", 9, CATEGORY.SCEPTRE, 26), // Purity of Fire/Ice/Lightning

			new Name("Rattling Sceptre", 10, CATEGORY.SCEPTRE, 0), // Skeletal Warrior
			new Name("Wrath Sceptre", 10, CATEGORY.SCEPTRE, 49), // Fulmination
			new Name("Omen Sceptre", 14.7, CATEGORY.SCEPTRE, 16), // Malice

			// https://poe2db.tw/us/Wands#WandsItem
			new Name("Withered Wand", 1, CATEGORY.WAND, 6), // Chaos Bolt
			new Name("Galvanic Wand", 1, CATEGORY.WAND, 25), // Galvanic Field
			new Name("Bone Wand", 2, CATEGORY.WAND, 2), // Bone Blast
			new Name("Siphoning Wand", 2, CATEGORY.WAND, 11), // Power Siphon
			new Name("Volatile Wand", 2, CATEGORY.WAND, 16), // Volatile Dead
			new Name("Attuned Wand", 2.5, CATEGORY.WAND, 2), // Mana Drain
			new Name("Dueling Wand", 9, CATEGORY.SCEPTRE, 65), // Spellslinger

			// https://poe2db.tw/us/Staves#StavesItem
			new Name("Reflecting Staff", 1, CATEGORY.STAFF, 70), // Mirror of Refraction, only exists as a unique
			new Name("Reaping Staff", 2, CATEGORY.STAFF, 38), // Reap
			new Name("Roaring Staff", 2, CATEGORY.STAFF, 49), // Unleash
			new Name("Sanctified Staff", 2, CATEGORY.STAFF, 56), // Consecrate
			new Name("Pyrophyte Staff", 2.5, CATEGORY.STAFF, 16), // Solar Orb
			new Name("Paralysing Staff", 2.5, CATEGORY.STAFF, 52), // Enervating Nova
			new Name("Ashen Staff", 3, CATEGORY.STAFF, 0), // Firebolt
			new Name("Gelid Staff", 3, CATEGORY.STAFF, 2), // Freezing Shards
			new Name("Voltaic Staff", 3, CATEGORY.STAFF, 2), // Lightning Bolt
			new Name("Chiming Staff", 3, CATEGORY.STAFF, 25), // Sigil of Power

			// https://poe2db.tw/us/One_Hand_Maces#OneHandMacesItem
			new Name("Wooden Club", 1, CATEGORY.ONE_HANDED_MACE, 0),
			new Name("Smithing Hammer", 1, CATEGORY.ONE_HANDED_MACE, 4),
			new Name("Slim Mace", 1, CATEGORY.ONE_HANDED_MACE, 10),
			new Name("Spiked Club", 1, CATEGORY.ONE_HANDED_MACE, 16),
			new Name("Warpick", 1, CATEGORY.ONE_HANDED_MACE, 22),
			new Name("Plated Mace", 1, CATEGORY.ONE_HANDED_MACE, 26),
			new Name("Brigand Mace", 1, CATEGORY.ONE_HANDED_MACE, 33),
			new Name("Construct Hammer", 1, CATEGORY.ONE_HANDED_MACE, 36),
			new Name("Morning Star", 1, CATEGORY.ONE_HANDED_MACE, 45),
			new Name("Jade Club", 1, CATEGORY.ONE_HANDED_MACE, 49),
			new Name("Flanged Mace", 1, CATEGORY.ONE_HANDED_MACE, 67),
			new Name("Crown Mace", 1, CATEGORY.ONE_HANDED_MACE, 72),
			new Name("Marauding Mace", 5, CATEGORY.ONE_HANDED_MACE, 77), // 45-74 phys, 5% cc, x1.4, Breaks 150–250 Armour on Hit

			new Name("Molten Hammer", 14.7, CATEGORY.ONE_HANDED_MACE, 77), // 37-61.5 phys, 37-61.5 fire, 5% cc, x1.4
			new Name("Akoyan Club", 14.7, CATEGORY.ONE_HANDED_MACE, 78), // 50-83 phys, 5% cc, x1.4, Generate 1 Glory when you kill an enemy
			new Name("Strife Pick", 14.7, CATEGORY.ONE_HANDED_MACE, 78), // 51-69 phys, 7% cc, x1.4, +5–10% to Critical Damage Bonus
			new Name("Fortified Hammer", 14.7, CATEGORY.ONE_HANDED_MACE, 79), // 70-86 phys, 5% cc, x1.3, 25% chance for Slam Skills to create Jagged Ground

			// https://poe2db.tw/us/Spears#SpearsItem
			new Name("Hardwood Spear", 1, CATEGORY.SPEAR, 0),
			new Name("Ironhead Spear", 1, CATEGORY.SPEAR, 5),
			new Name("Hunting Spear", 1, CATEGORY.SPEAR, 10),
			new Name("Winged Spear", 1, CATEGORY.SPEAR, 16),
			new Name("War Spear", 1, CATEGORY.SPEAR, 21),
			new Name("Forked Spear", 1, CATEGORY.SPEAR, 26),
			new Name("Barbed Spear", 1, CATEGORY.SPEAR, 33),
			new Name("Broad Spear", 1, CATEGORY.SPEAR, 40),
			new Name("Crossblade Spear", 1, CATEGORY.SPEAR, 45),
			new Name("Seaglass Spear", 1, CATEGORY.SPEAR, 51),
			new Name("Helix Spear", 1, CATEGORY.SPEAR, 65),
			new Name("Orichalcum Spear", 1, CATEGORY.SPEAR, 67),
			new Name("Pronged Spear", 1, CATEGORY.SPEAR, 72),
			new Name("Soaring Spear", 2, CATEGORY.SPEAR, 70),
			new Name("Spiked Spear", 2, CATEGORY.SPEAR, 77), // 41-77 phys, 6% cc, x1.5, Bleeding you inflict deals Damage 10–20% faster
			new Name("Flying Spear", 2, CATEGORY.SPEAR, 78), // 47-79 phys, 5% cc, x1.55, 25–35% increased Projectile Speed with this Weapon
			new Name("Grand Spear", 2.5, CATEGORY.SPEAR, 79), // 56-84 phys, 5% cc, x1.4, 25% increased Melee Strike Range with this weapon
			new Name("Guardian Spear", 3, CATEGORY.SPEAR, 75), // 38-79 phys, 5% cc, x1.55, Prevent +3–7% of Damage from Deflected Hits
			new Name("Stalking Spear", 3, CATEGORY.SPEAR, 77), // 47-79 phys, 5% cc, x1.55, 15–25% chance to Maim on Hit

			new Name("Akoyan Spear", 12.4, CATEGORY.SPEAR, 78), // 37-69 phys, 7.5% cc, x1.55, Strikes are Ancestrally Boosted, no more than once every 6 seconds

			// https://poe2db.tw/us/Bows#BowsItem
			new Name("Crude Bow", 1, CATEGORY.BOW, 0),
			new Name("Shortbow", 1, CATEGORY.BOW, 5),
			new Name("Warden Bow", 1, CATEGORY.BOW, 11),
			new Name("Recurve Bow", 1, CATEGORY.BOW, 16),
			new Name("Composite Bow", 1, CATEGORY.BOW, 22),
			new Name("Dualstring Bow", 1, CATEGORY.BOW, 28),
			new Name("Cultist Bow", 1, CATEGORY.BOW, 33),
			new Name("Zealot Bow", 1, CATEGORY.BOW, 39),
			new Name("Artillery Bow", 1, CATEGORY.BOW, 45),
			new Name("Tribal Bow", 1, CATEGORY.BOW, 50),
			new Name("Ironwood Shortbow", 1, CATEGORY.BOW, 67),
			new Name("Cavalry Bow", 1, CATEGORY.BOW, 72),
			new Name("Obliterator Bow", 3, CATEGORY.BOW, 78), // 49-91 phys, 5% cc, x1.15, Bow Rain Skills fire 50% increased number of Projectiles
			new Name("Gemini Bow", 4, CATEGORY.BOW, 78), // 39-72 phys, 5% cc, x1.15, +50% Surpassing chance to fire an additional Projectile

			new Name("Guardian Bow", 10, CATEGORY.BOW, 77), // 53-88 phys, 5% cc, x1.15, 25–35% chance to Chain
			new Name("Fanatic Bow", 14.7, CATEGORY.BOW, 79), // 45-75 phys, 28-64 chaos, 6.5% cc, x1.2
			new Name("Warmonger Bow", 27.2, CATEGORY.BOW, 77), // 56-84 phys, 5% cc, x1.2

			// https://poe2db.tw/us/Crossbows#CrossbowsItem
			new Name("Makeshift Crossbow", 1, CATEGORY.CROSSBOW, 0),
			new Name("Tense Crossbow", 1, CATEGORY.CROSSBOW, 4),
			new Name("Sturdy Crossbow", 1, CATEGORY.CROSSBOW, 10),
			new Name("Varnished Crossbow", 1, CATEGORY.CROSSBOW, 16),
			new Name("Dyad Crossbow", 1, CATEGORY.CROSSBOW, 20),
			new Name("Alloy Crossbow", 1, CATEGORY.CROSSBOW, 26),
			new Name("Bombard Crossbow", 1, CATEGORY.CROSSBOW, 33),
			new Name("Construct Crossbow", 1, CATEGORY.CROSSBOW, 38),
			new Name("Blackfire Crossbow", 1, CATEGORY.CROSSBOW, 45),
			new Name("Piercing Crossbow", 1, CATEGORY.CROSSBOW, 50),
			new Name("Stout Crossbow", 1, CATEGORY.CROSSBOW, 67),
			new Name("Engraved Crossbow", 1, CATEGORY.CROSSBOW, 72),
			new Name("Gemini Crossbow", 3, CATEGORY.CROSSBOW, 78), // 29-118 phys, 5% cc, x1.55, r0.8, Rain Skills fire an additional Projectile
			new Name("Flexed Crossbow", 4, CATEGORY.CROSSBOW, 77), // 24-111 phys, 5% cc, x1.6, r0.85, 20–30% increased Bolt Speed
			new Name("Siege Crossbow", 5, CATEGORY.CROSSBOW, 79), // 24-114 phys, 5% cc, x1.55, r0.75, Grenade Skills Fire an additional Projectile

			new Name("Elegant Crossbow", 12.4, CATEGORY.CROSSBOW, 78), // 24-111 phys, 8.5% cc, x1.55, r0.85, Bolts Pierce 1 additional target
			new Name("Desolate Crossbow", 13.4, CATEGORY.CROSSBOW, 77), // 28-113 phys, 5% cc, x1.55, r1, 15–25% increased Cooldown Recovery Rate

			// https://poe2db.tw/us/Quarterstaves#QuarterstavesItem
			new Name("Wrapped Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 0),
			new Name("Long Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 4),
			new Name("Gothic Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 11),
			new Name("Crackling Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 16),
			new Name("Crescent Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 20),
			new Name("Steelpoint Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 28),
			new Name("Slicing Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 33),
			new Name("Barrier Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 37),
			new Name("Hefty Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 45),
			new Name("Smooth Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 49),
			new Name("Sinister Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 67),
			new Name("Lunar Quarterstaff", 1, CATEGORY.QUARTERSTAFF, 72),
			new Name("Razor Quarterstaff", 2.5, CATEGORY.QUARTERSTAFF, 77), // 62-104 phys, 10% cc, x1.35, Fissures Branch an additional time
			new Name("Aegis Quarterstaff", 3, CATEGORY.QUARTERSTAFF, 79), // 63-104 phys, 10% cc, x1.3, +12–18% to Block chance
			new Name("Skullcrusher Quarterstaff", 4, CATEGORY.QUARTERSTAFF, 75), // 57-118 phys, 10% cc, x1.25, 20–50% chance to Daze on Hit
			new Name("Striking Quarterstaff", 7, CATEGORY.QUARTERSTAFF, 77), // 51-107 phys, 10% cc, x1.35, 16% increased Melee Strike Range with this weapon

			new Name("Dreaming Quarterstaff", 14.7, CATEGORY.QUARTERSTAFF, 78), // 97-131 phys, 0% cc, x1.4, 50% increased Broken Stance Magnitude
			new Name("Bolting Quarterstaff", 45.9, CATEGORY.QUARTERSTAFF, 78), // 23-93 phys, 1-100 lightning, 10% cc, x1.35

			// https://poe2db.tw/us/Talismans#TalismansItem
			new Name("Changeling Talisman", 1, CATEGORY.TALISMAN, 0),
			new Name("Nettle Talisman", 1, CATEGORY.TALISMAN, 5),
			new Name("Cinderbark Talisman", 1, CATEGORY.TALISMAN, 10),
			new Name("Familial Talisman", 1, CATEGORY.TALISMAN, 16),
			new Name("Frenzied Talisman", 1, CATEGORY.TALISMAN, 22),
			new Name("Primal Talisman", 1, CATEGORY.TALISMAN, 28),
			new Name("Rabid Talisman", 1, CATEGORY.TALISMAN, 34),
			new Name("Vicious Talisman", 1, CATEGORY.TALISMAN, 40),
			new Name("Voltfang Talisman", 1, CATEGORY.TALISMAN, 46),
			new Name("Lumbering Talisman", 1, CATEGORY.TALISMAN, 52),
			new Name("Spiny Talisman", 1, CATEGORY.TALISMAN, 67),
			new Name("Wildwood Talisman", 1, CATEGORY.TALISMAN, 70),
			new Name("Ashbark Talisman", 1, CATEGORY.TALISMAN, 72),
			new Name("Alpha Talisman", 2, CATEGORY.TALISMAN, 75), // 71-107 phys, 9% cc, x1.25, +14–18% to Block chance
			new Name("Fang Talisman", 3, CATEGORY.TALISMAN, 77), // 74-124 phys, 8% cc, x1.2, Minions deal 30–50% increased Damage
			new Name("Maji Talisman", 3, CATEGORY.TALISMAN, 79), // 62-115 phys, 8% cc, x1.2, +7–10 to Maximum Rage
			new Name("Thunder Talisman", 3.5, CATEGORY.TALISMAN, 77), // 27.3-155.4 phys, 11.7-66.6 lightning, 8% cc, x1.2, 20–30% increased Magnitude of Shock you inflict
			new Name("Jade Talisman", 4, CATEGORY.TALISMAN, 78), // 92-138 phys, 5% cc, x1.1
			new Name("Fungal Talisman", 5, CATEGORY.TALISMAN, 78), // 70-117 phys, 8% cc, x1.3

			// https://poe2db.tw/us/Two_Hand_Maces#TwoHandMacesItem
			new Name("Felled Greatclub", 1, CATEGORY.TWO_HANDED_MACE, 0),
			new Name("Oak Greathammer", 1, CATEGORY.TWO_HANDED_MACE, 4),
			new Name("Forge Maul", 1, CATEGORY.TWO_HANDED_MACE, 11),
			new Name("Studded Greatclub", 1, CATEGORY.TWO_HANDED_MACE, 16),
			new Name("Cultist Greathammer", 1, CATEGORY.TWO_HANDED_MACE, 22),
			new Name("Temple Maul", 1, CATEGORY.TWO_HANDED_MACE, 28),
			new Name("Leaden Greathammer", 1, CATEGORY.TWO_HANDED_MACE, 33),
			new Name("Crumbling Maul", 1, CATEGORY.TWO_HANDED_MACE, 38),
			new Name("Pointed Maul", 1, CATEGORY.TWO_HANDED_MACE, 45),
			new Name("Totemic Greatclub", 1, CATEGORY.TWO_HANDED_MACE, 50),
			new Name("Anvil Maul", 1, CATEGORY.TWO_HANDED_MACE, 67),
			new Name("Sacred Maul", 1, CATEGORY.TWO_HANDED_MACE, 72),
			new Name("Ruination Maul", 5, CATEGORY.TWO_HANDED_MACE, 79), // 95-116 phys, 8% cc, x1.1, Causes Enemies to Explode on Critical kill, for 10% of their Life as Physical Damage
			new Name("Fanatic Greathammer", 8, CATEGORY.TWO_HANDED_MACE, 78), // 92-125 phys, 5% cc, x1.05, Strikes deal Splash Damage

			new Name("Massive Greathammer", 10, CATEGORY.TWO_HANDED_MACE, 77), // 109-147 phys, 5% cc, x1.1
			new Name("Tawhoan Greatclub", 10, CATEGORY.TWO_HANDED_MACE, 78), // 103-140 phys, 5% cc, x1.1, Warcries Empower an additional Attack
			new Name("Ironwood Greathammer", 36.8, CATEGORY.TWO_HANDED_MACE, 77), // 90-168 phys, 5% cc, x1.05, Causes 30–50% increased Stun Buildup

			// https://poe2db.tw/us/Bucklers#BucklersItem
			new Name("Leather Buckler", 1, CATEGORY.BUCKLER, 0),
			new Name("Wooden Buckler", 1, CATEGORY.BUCKLER, 5),
			new Name("Plated Buckler", 1, CATEGORY.BUCKLER, 11),
			new Name("Iron Buckler", 1, CATEGORY.BUCKLER, 16),
			new Name("Ridged Buckler", 1, CATEGORY.BUCKLER, 22),
			new Name("Spiked Buckler", 1, CATEGORY.BUCKLER, 26),
			new Name("Ringed Buckler", 1, CATEGORY.BUCKLER, 33),
			new Name("Edged Buckler", 1, CATEGORY.BUCKLER, 39),
			new Name("Laminate Buckler", 1, CATEGORY.BUCKLER, 45),
			new Name("Pearl Buckler", 1, CATEGORY.BUCKLER, 50),
			new Name("Ornate Buckler", 1, CATEGORY.BUCKLER, 52),
			new Name("Ornate Buckler", 1, CATEGORY.BUCKLER, 65),
			new Name("Gutspike Buckler", 1, CATEGORY.BUCKLER, 70),
			new Name("Ancient Buckler", 1, CATEGORY.BUCKLER, 75),
			new Name("Desert Buckler", 1, CATEGORY.BUCKLER, 80),

			// https://poe2db.tw/us/Shields#ShieldsItem
			new Name("Splintered Tower Shield", 1, CATEGORY.SHIELD_AM, 0),
			new Name("Painted Tower Shield", 1, CATEGORY.SHIELD_AM, 6),
			new Name("Braced Tower Shield", 1, CATEGORY.SHIELD_AM, 12),
			new Name("Barricade Tower Shield", 1, CATEGORY.SHIELD_AM, 16),
			new Name("Effigial Tower Shield", 1, CATEGORY.SHIELD_AM, 21),
			new Name("Rampart Tower Shield", 1, CATEGORY.SHIELD_AM, 28),
			new Name("Heraldric Tower Shield", 1, CATEGORY.SHIELD_AM, 33),
			new Name("Stone Tower Shield", 1, CATEGORY.SHIELD_AM, 36),
			new Name("Crucible Tower Shield", 1, CATEGORY.SHIELD_AM, 45),
			new Name("Ancestor Tower Shield", 1, CATEGORY.SHIELD_AM, 50),
			new Name("Royal Tower Shield", 1, CATEGORY.SHIELD_AM, 65),
			new Name("Fortress Tower Shield", 1, CATEGORY.SHIELD_AM, 70),
			new Name("Vaal Tower Shield", 1, CATEGORY.SHIELD_AM, 75),
			new Name("Tawhoan Tower Shield", 5, CATEGORY.SHIELD_AM, 80),

			new Name("Hardwood Targe", 1, CATEGORY.SHIELD_AM_EV, 0),
			new Name("Pelage Targe", 1, CATEGORY.SHIELD_AM_EV, 8),
			new Name("Studded Targe", 1, CATEGORY.SHIELD_AM_EV, 16),
			new Name("Crescent Targe", 1, CATEGORY.SHIELD_AM_EV, 26),
			new Name("Chiseled Targe", 1, CATEGORY.SHIELD_AM_EV, 33),
			new Name("Feathered Targe", 1, CATEGORY.SHIELD_AM_EV, 37),
			new Name("Stratified Targe", 1, CATEGORY.SHIELD_AM_EV, 46),
			new Name("Carved Targe", 1, CATEGORY.SHIELD_AM_EV, 51),
			new Name("Mammoth Targe", 1, CATEGORY.SHIELD_AM_EV, 65),
			new Name("Baroque Targe", 1, CATEGORY.SHIELD_AM_EV, 70),
			new Name("Soaring Targe", 1, CATEGORY.SHIELD_AM_EV, 75),
			new Name("Golden Targe", 3, CATEGORY.SHIELD_AM_EV, 80),

			new Name("Blazon Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 0),
			new Name("Sigil Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 7),
			new Name("Emblem Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 16),
			new Name("Jingling Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 28),
			new Name("Sectarian Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 33),
			new Name("Omen Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 36),
			new Name("Wayward Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 45),
			new Name("Seer Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 50),
			new Name("Intricate Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 65),
			new Name("Sekheman Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 70),
			new Name("Vaal Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 75),
			new Name("Blacksteel Crest Shield", 1, CATEGORY.SHIELD_AM_ES, 80),

			// https://poe2db.tw/us/Foci#FociItem
			new Name("Twig Focus", 1, CATEGORY.FOCUS, 0),
			new Name("Woven Focus", 1, CATEGORY.FOCUS, 6),
			new Name("Antler Focus", 1, CATEGORY.FOCUS, 10),
			new Name("Engraved Focus", 1, CATEGORY.FOCUS, 16),
			new Name("Tonal Focus", 1, CATEGORY.FOCUS, 22),
			new Name("Crystal Focus", 1, CATEGORY.FOCUS, 26),
			new Name("Voodoo Focus", 1, CATEGORY.FOCUS, 33),
			new Name("Plumed Focus", 1, CATEGORY.FOCUS, 36),
			new Name("Runed Focus", 1, CATEGORY.FOCUS, 45),
			new Name("Whorl Focus", 1, CATEGORY.FOCUS, 51),
			new Name("Druidic Focus", 1, CATEGORY.FOCUS, 65),
			new Name("Leyline Focus", 1, CATEGORY.FOCUS, 70),
			new Name("Sacred Focus", 1, CATEGORY.FOCUS, 75),

			new Name("Tasalian Focus", 14.7, CATEGORY.FOCUS, 80),

			// https://poe2db.tw/us/Quivers#QuiversItem
			new Name("Visceral Quiver", 3, CATEGORY.QUIVER, 65), // 20–30% increased Critical Hit Chance for Attacks
			new Name("Volant Quiver", 4.5, CATEGORY.QUIVER, 61), // 20–30% increased Arrow Speed
			new Name("Primed Quiver", 5, CATEGORY.QUIVER, 51), // 7–10% increased Attack Speed
			new Name("Penetrating Quiver", 8.5, CATEGORY.QUIVER, 55), //+100% Surpassing chance to Pierce a target

			new Name("Fire Quiver", 14.7, CATEGORY.QUIVER, 8), // Adds 3 to 5 Fire damage to Attacks
			new Name("Two-Point Quiver", 14.7, CATEGORY.QUIVER, 24), // 20–30% increased Accuracy Rating
			new Name("Blunt Quiver", 14.7, CATEGORY.QUIVER, 33), // 25–40% increased Stun Buildup
			new Name("Serrated Quiver", 14.7, CATEGORY.QUIVER, 44), // Attacks have 15–20% chance to Maim on Hit
			new Name("Sacral Quiver", 20.3, CATEGORY.QUIVER, 16), // Gain 2–3 Life per Enemy Hit with Attacks
			new Name("Toxic Quiver", 20.4, CATEGORY.QUIVER, 39), // 15–25% increased Magnitude of Poison you inflict
			new Name("Broadhead Quiver", 73.5, CATEGORY.QUIVER, 0), // Adds 1 to 3 Physical Damage to Attacks

			// https://poe2db.tw/us/Helmets
			new Name("Rusted Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 0),
			new Name("Soldier Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 12),
			new Name("Wrapped Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 16),
			new Name("Spired Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 27),
			new Name("Elite Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 33),
			new Name("Warrior Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 36),
			new Name("Commander Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 45),
			new Name("Fierce Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 51),
			new Name("Warmonger Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 65),
			new Name("Masked Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 70),
			new Name("Paragon Greathelm", 1, CATEGORY_CUSTOM.HELMET_AM, 75),
			new Name("Imperial Greathelm", 7.5, CATEGORY_CUSTOM.HELMET_AM, 80),

			new Name("Shabby Hood", 1, CATEGORY_CUSTOM.HELMET_EV, 0),
			new Name("Felt Cap", 1, CATEGORY_CUSTOM.HELMET_EV, 10),
			new Name("Lace Hood", 1, CATEGORY_CUSTOM.HELMET_EV, 16),
			new Name("Swathed Cap", 1, CATEGORY_CUSTOM.HELMET_EV, 26),
			new Name("Hunter Hood", 1, CATEGORY_CUSTOM.HELMET_EV, 33),
			new Name("Viper Cap", 1, CATEGORY_CUSTOM.HELMET_EV, 38),
			new Name("Corsair Cap", 1, CATEGORY_CUSTOM.HELMET_EV, 45),
			new Name("Leatherbound Hood", 1, CATEGORY_CUSTOM.HELMET_EV, 50),
			new Name("Woven Cap", 1, CATEGORY_CUSTOM.HELMET_EV, 65),
			new Name("Desert Cap", 1, CATEGORY_CUSTOM.HELMET_EV, 70),
			new Name("Trapper Hood", 1, CATEGORY_CUSTOM.HELMET_EV, 75),
			new Name("Freebooter Cap", 1.5, CATEGORY_CUSTOM.HELMET_EV, 80),

			new Name("Twig Circlet", 1, CATEGORY_CUSTOM.HELMET_ES, 0),
			new Name("Wicker Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 10),
			new Name("Beaded Circlet", 1, CATEGORY_CUSTOM.HELMET_ES, 16),
			new Name("Chain Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 26),
			new Name("Feathered Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 33),
			new Name("Gold Circlet", 1, CATEGORY_CUSTOM.HELMET_ES, 40),
			new Name("Vermeil Circlet", 1, CATEGORY_CUSTOM.HELMET_ES, 45),
			new Name("Jade Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 50),
			new Name("Skycrown Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 65),
			new Name("Sorcerous Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 70),
			new Name("Kamasan Tiara", 1, CATEGORY_CUSTOM.HELMET_ES, 75),
			new Name("Ancestral Tiara", 3.5, CATEGORY_CUSTOM.HELMET_ES, 80),

			new Name("Brimmed Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 5),
			new Name("Guarded Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 11),
			new Name("Visored Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 16),
			new Name("Cowled Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 26),
			new Name("Shielded Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 33),
			new Name("Closed Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 45),
			new Name("Warded Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 65),
			new Name("Cryptic Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 70),
			new Name("Champion Helm", 1, CATEGORY_CUSTOM.HELMET_AM_EV, 75),

			new Name("Iron Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 5),
			new Name("Horned Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 10),
			new Name("Cultist Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 16),
			new Name("Martyr Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 28),
			new Name("Heavy Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 33),
			new Name("Spiritbone Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 45),
			new Name("Druidic Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 65),
			new Name("Saintly Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 70),
			new Name("Divine Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 75),
			new Name("Cryptic Crown", 1, CATEGORY_CUSTOM.HELMET_AM_ES, 80),

			new Name("Hewn Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 5),
			new Name("Face Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 10),
			new Name("Hooded Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 16),
			new Name("Veiled Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 28),
			new Name("Tribal Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 33),
			new Name("Solid Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 45),
			new Name("Brigand Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 65),
			new Name("Faridun Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 70),
			new Name("Soaring Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 75),
			new Name("Grinning Mask", 1, CATEGORY_CUSTOM.HELMET_EV_ES, 80),

			// https://poe2db.tw/us/Body_Armours#BodyArmoursItem
			new Name("Rusted Cuirass", 1, CATEGORY_CUSTOM.BODY_AM, 0),
			new Name("Fur Plate", 1, CATEGORY_CUSTOM.BODY_AM, 4),
			new Name("Iron Cuirass", 1, CATEGORY_CUSTOM.BODY_AM, 11),
			new Name("Raider Plate", 1, CATEGORY_CUSTOM.BODY_AM, 16),
			new Name("Maraketh Cuirass", 1, CATEGORY_CUSTOM.BODY_AM, 20),
			new Name("Steel Plate", 1, CATEGORY_CUSTOM.BODY_AM, 27),
			new Name("Full Plate", 1, CATEGORY_CUSTOM.BODY_AM, 33),
			new Name("Vaal Cuirass", 1, CATEGORY_CUSTOM.BODY_AM, 37),
			new Name("Juggernaut Plate", 1, CATEGORY_CUSTOM.BODY_AM, 45),
			new Name("Chieftain Cuirass", 1, CATEGORY_CUSTOM.BODY_AM, 50),
			new Name("Utzaal Cuirass", 2, CATEGORY_CUSTOM.BODY_AM, 75), // 496 AM, 30–40% increased Stun Threshold
			new Name("Soldier Cuirass", 4, CATEGORY_CUSTOM.BODY_AM, 65), // 496 AM
			new Name("Warlord Cuirass", 6, CATEGORY_CUSTOM.BODY_AM, 80), // 496 AM, +15–25% of Armour also applies to Elemental Damage
			new Name("Ornate Plate", 9, CATEGORY_CUSTOM.BODY_AM, 70), // 496 AM, Regenerate 1.5–2.5% of maximum Life per second

			new Name("Leather Vest", 1, CATEGORY_CUSTOM.BODY_EV, 0),
			new Name("Quilted Vest", 1, CATEGORY_CUSTOM.BODY_EV, 4),
			new Name("Pathfinder Coat", 1, CATEGORY_CUSTOM.BODY_EV, 11),
			new Name("Shrouded Vest", 1, CATEGORY_CUSTOM.BODY_EV, 16),
			new Name("Rhoahide Coat", 1, CATEGORY_CUSTOM.BODY_EV, 22),
			new Name("Studded Vest", 1, CATEGORY_CUSTOM.BODY_EV, 26),
			new Name("Scout's Vest", 1, CATEGORY_CUSTOM.BODY_EV, 33),
			new Name("Serpentscale Coat", 1, CATEGORY_CUSTOM.BODY_EV, 36),
			new Name("Corsair Vest", 1, CATEGORY_CUSTOM.BODY_EV, 45),
			new Name("Smuggler Coat", 1, CATEGORY_CUSTOM.BODY_EV, 51),
			new Name("Swiftstalker Coat", 1, CATEGORY_CUSTOM.BODY_EV, 65), // 451 EV, 20–30% reduced Slowing Potency of Debuffs on You
			new Name("Wyrmscale Coat", 2, CATEGORY_CUSTOM.BODY_EV, 75), // 451 EV, 30–40% increased Elemental Ailment Threshold
			new Name("Corsair Coat", 2, CATEGORY_CUSTOM.BODY_EV, 80), // 451 EV, 5% increased Movement Speed
			new Name("Slipstrike Vest", 8.5, CATEGORY_CUSTOM.BODY_EV, 70), // 519 EV

			new Name("Tattered Robe", 1, CATEGORY_CUSTOM.BODY_ES, 0),
			new Name("Feathered Robe", 1, CATEGORY_CUSTOM.BODY_ES, 5),
			new Name("Hexer's Robe", 1, CATEGORY_CUSTOM.BODY_ES, 11),
			new Name("Bone Raiment", 1, CATEGORY_CUSTOM.BODY_ES, 16),
			new Name("Silk Robe", 1, CATEGORY_CUSTOM.BODY_ES, 22),
			new Name("Keth Raiment", 1, CATEGORY_CUSTOM.BODY_ES, 28),
			new Name("Votive Raiment", 1, CATEGORY_CUSTOM.BODY_ES, 33),
			new Name("Altar Robe", 1, CATEGORY_CUSTOM.BODY_ES, 40),
			new Name("Elementalist Robe", 1, CATEGORY_CUSTOM.BODY_ES, 45),
			new Name("Mystic Raiment", 1, CATEGORY_CUSTOM.BODY_ES, 49),
			new Name("Feathered Raiment", 5, CATEGORY_CUSTOM.BODY_ES, 80), /// 153 ES, 5–10% of Damage is taken from Mana before Life

			new Name("Vile Robe", 10, CATEGORY_CUSTOM.BODY_ES, 65), /// 171 ES
			new Name("Flowing Raiment", 14.7, CATEGORY_CUSTOM.BODY_ES, 70), /// 153 ES, 40–50% increased Mana Regeneration Rate
			new Name("Sacramental Robe", 14.7, CATEGORY_CUSTOM.BODY_ES, 75), /// 153 ES, 20–25% increased Energy Shield Recharge Rate

			new Name("Chain Mail", 1, CATEGORY_CUSTOM.BODY_AM_EV, 0),
			new Name("Rogue Armour", 1, CATEGORY_CUSTOM.BODY_AM_EV, 11),
			new Name("Vagabond Armour", 1, CATEGORY_CUSTOM.BODY_AM_EV, 16),
			new Name("Cloaked Mail", 1, CATEGORY_CUSTOM.BODY_AM_EV, 26),
			new Name("Explorer Armour", 1, CATEGORY_CUSTOM.BODY_AM_EV, 33),
			new Name("Scale Mail", 1, CATEGORY_CUSTOM.BODY_AM_EV, 37),
			new Name("Knight Armour", 1, CATEGORY_CUSTOM.BODY_AM_EV, 45),
			new Name("Ancestral Mail", 1, CATEGORY_CUSTOM.BODY_AM_EV, 50),
			new Name("Death Mail", 1.5, CATEGORY_CUSTOM.BODY_AM_EV, 75), // 313 AM, 285 EV
			new Name("Dastard Armour", 3, CATEGORY_CUSTOM.BODY_AM_EV, 65), // 303 AM, 276 EV, +60–80 to maximum Life
			new Name("Thane Mail", 5, CATEGORY_CUSTOM.BODY_AM_EV, 80), // 273 AM, 248 EV, Hits against you have 15–25% reduced Critical Damage Bonus

			new Name("Pilgrim Vestments", 1, CATEGORY_CUSTOM.BODY_AM_ES, 0),
			new Name("Pelt Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 10),
			new Name("Mail Vestments", 1, CATEGORY_CUSTOM.BODY_AM_ES, 16),
			new Name("Shaman Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 28),
			new Name("Ironclad Vestments", 1, CATEGORY_CUSTOM.BODY_AM_ES, 33),
			new Name("Sacrificial Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 36),
			new Name("Cleric Vestments", 1, CATEGORY_CUSTOM.BODY_AM_ES, 45),
			new Name("Tideseer Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 51),
			new Name("Wolfskin Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 65), // 273 AM, 76 ES
			new Name("Conjurer Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 70), // 273 AM, 76 ES, +20–30 to Spirit
			new Name("Death Mantle", 1, CATEGORY_CUSTOM.BODY_AM_ES, 75), // 273 AM, 76 ES, +1% to all Maximum Elemental Resistances
			new Name("Seastorm Mantle", 2, CATEGORY_CUSTOM.BODY_AM_ES, 80), // 273 AM, 76 ES, 8–14% of Damage taken Recouped as Life

			new Name("Hermit Garb", 1, CATEGORY_CUSTOM.BODY_EV_ES, 0),
			new Name("Waxed Jacket", 1, CATEGORY_CUSTOM.BODY_EV_ES, 11),
			new Name("Marabout Garb", 1, CATEGORY_CUSTOM.BODY_EV_ES, 16),
			new Name("Wayfarer Jacket", 1, CATEGORY_CUSTOM.BODY_EV_ES, 28),
			new Name("Anchorite Garb", 1, CATEGORY_CUSTOM.BODY_EV_ES, 33),
			new Name("Scalper's Jacket", 1, CATEGORY_CUSTOM.BODY_EV_ES, 39),
			new Name("Scoundrel Jacket", 1, CATEGORY_CUSTOM.BODY_EV_ES, 45),
			new Name("Ascetic Garb", 1, CATEGORY_CUSTOM.BODY_EV_ES, 51),
			new Name("Falconer's Jacket", 1, CATEGORY_CUSTOM.BODY_EV_ES, 75), // 248 EV, 76 ES, 5% increased Movement Speed
			new Name("Sleek Jacket", 3, CATEGORY_CUSTOM.BODY_EV_ES, 65), // 248 EV, 76 ES
			new Name("Rambler Jacket", 3, CATEGORY_CUSTOM.BODY_EV_ES, 70), // 248 EV, 76 ES, +7–13% to Chaos Resistance
			new Name("Austere Garb", 3, CATEGORY_CUSTOM.BODY_EV_ES, 80), // 248 EV, 76 ES, 10–15% reduced Elemental Ailment Duration on you

			new Name("Sacrificial Regalia", 1, CATEGORY_CUSTOM.BODY_EV_ES, 75), // 273 AM, 248 EV, 76 ES, +1 to Level of all Corrupted Skill Gems

			// https://poe2db.tw/us/Gloves
			new Name("Stocky Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 0),
			new Name("Riveted Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 11),
			new Name("Tempered Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 16),
			new Name("Bolstered Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 27),
			new Name("Moulded Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 33),
			new Name("Detailed Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 45),
			new Name("Knightly Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 65),
			new Name("Ornate Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 70),
			new Name("Vaal Mitts", 1, CATEGORY_CUSTOM.GLOVES_AM, 75),

			new Name("Massive Mitts", 11, CATEGORY_CUSTOM.GLOVES_AM, 80),

			new Name("Suede Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 0),
			new Name("Firm Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 11),
			new Name("Bound Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 16),
			new Name("Sectioned Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 28),
			new Name("Spined Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 33),
			new Name("Fine Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 45),
			new Name("Stalking Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 65),
			new Name("Grand Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 70),
			new Name("Barbed Bracers", 1, CATEGORY_CUSTOM.GLOVES_EV, 75),
			new Name("Polished Bracers", 5.5, CATEGORY_CUSTOM.GLOVES_EV, 80),

			new Name("Torn Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 0),
			new Name("Sombre Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 12),
			new Name("Stitched Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 16),
			new Name("Jewelled Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 26),
			new Name("Intricate Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 33),
			new Name("Pauascale Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 45),
			new Name("Embroidered Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 52),
			new Name("Grim Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 65),
			new Name("Opulent Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 70),
			new Name("Vaal Gloves", 1, CATEGORY_CUSTOM.GLOVES_ES, 75),

			new Name("Sirenscale Gloves", 11.7, CATEGORY_CUSTOM.GLOVES_ES, 80),

			new Name("Ringmail Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 6),
			new Name("Layered Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 16),
			new Name("Doubled Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 33),
			new Name("Plate Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 45),
			new Name("Steelmail Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 65),
			new Name("Commander Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 70),
			new Name("Cultist Gauntlets", 1, CATEGORY_CUSTOM.GLOVES_AM_EV, 75),
			new Name("Blacksteel Gauntlets", 5, CATEGORY_CUSTOM.GLOVES_AM_EV, 80),

			new Name("Rope Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 5),
			new Name("Aged Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 16),
			new Name("Goldcast Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 33),
			new Name("Kalguuran Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 45),
			new Name("Bound Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 65),
			new Name("Ancient Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 70),
			new Name("Gleaming Cuffs", 1, CATEGORY_CUSTOM.GLOVES_AM_ES, 75),
			new Name("Adherent Cuffs", 5, CATEGORY_CUSTOM.GLOVES_AM_ES, 80),

			new Name("Gauze Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 4),
			new Name("Linen Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 16),
			new Name("Spiral Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 33),
			new Name("Buckled Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 45),
			new Name("War Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 65),
			new Name("Elegant Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 70),
			new Name("Vaal Wraps", 1, CATEGORY_CUSTOM.GLOVES_EV_ES, 75),
			new Name("Secured Wraps", 7.5, CATEGORY_CUSTOM.GLOVES_EV_ES, 80),

			// https://poe2db.tw/us/Boots#BootsItem
			new Name("Rough Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 0),
			new Name("Iron Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 11),
			new Name("Bronze Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 16),
			new Name("Trimmed Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 27),
			new Name("Stone Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 33),
			new Name("Reefsteel Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 45),
			new Name("Bulwark Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 65),
			new Name("Ornate Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 70),
			new Name("Vaal Greaves", 1, CATEGORY_CUSTOM.BOOTS_AM, 75),

			new Name("Tasalian Greaves", 14.9, CATEGORY_CUSTOM.BOOTS_AM, 80),

			new Name("Rawhide Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 0),
			new Name("Laced Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 11),
			new Name("Embossed Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 16),
			new Name("Studded Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 28),
			new Name("Lizardscale Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 33),
			new Name("Flared Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 45),
			new Name("Cinched Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 65),
			new Name("Cavalry Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 70),
			new Name("Dragonscale Boots", 1, CATEGORY_CUSTOM.BOOTS_EV, 75),

			new Name("Drakeskin Boots", 12.9, CATEGORY_CUSTOM.BOOTS_EV, 80),

			new Name("Straw Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 0),
			new Name("Wrapped Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 11),
			new Name("Lattice Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 16),
			new Name("Silk Slippers", 1, CATEGORY_CUSTOM.BOOTS_ES, 27),
			new Name("Feathered Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 33),
			new Name("Flax Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 45),
			new Name("Bound Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 65),
			new Name("Luxurious Slippers", 1, CATEGORY_CUSTOM.BOOTS_ES, 70),
			new Name("Sandsworn Sandals", 1, CATEGORY_CUSTOM.BOOTS_ES, 75),
			new Name("Sekhema Sandals", 5.5, CATEGORY_CUSTOM.BOOTS_ES, 80),

			new Name("Mail Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 6),
			new Name("Braced Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 16),
			new Name("Stacked Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 33),
			new Name("Covered Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 45),
			new Name("Veteran Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 65),
			new Name("Noble Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 70),
			new Name("Fortress Sabatons", 1, CATEGORY_CUSTOM.BOOTS_AM_EV, 75),

			new Name("Blacksteel Sabatons", 29.2, CATEGORY_CUSTOM.BOOTS_AM_EV, 80),

			new Name("Padded Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 5),
			new Name("Secured Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 16),
			new Name("Pelt Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 33),
			new Name("Weaver Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 45),
			new Name("Faithful Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 65),
			new Name("Apostle Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 70),
			new Name("Warlock Leggings", 1, CATEGORY_CUSTOM.BOOTS_AM_ES, 75),
			new Name("Cryptic Leggings", 3, CATEGORY_CUSTOM.BOOTS_AM_ES, 80),

			new Name("Frayed Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 5),
			new Name("Threaded Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 16),
			new Name("Hunting Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 33),
			new Name("Steelpoint Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 45),
			new Name("Wanderer Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 65),
			new Name("Charmed Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 70),
			new Name("Quickslip Shoes", 1, CATEGORY_CUSTOM.BOOTS_EV_ES, 75),
			new Name("Daggerfoot Shoes", 5, CATEGORY_CUSTOM.BOOTS_EV_ES, 80),

			// https://poe2db.tw/us/Amulets#AmuletsItem
			new Name("Distorted Amulet", 1, CATEGORY.AMULET, 0).special(), // -1 Suffix Modifier allowed, 2 random instils
			new Name("Dusk Amulet", 1, CATEGORY.AMULET, 0).special(), // +1 Prefix Modifier allowed, -1 Suffix Modifier allowed
			new Name("Penumbra Amulet", 1, CATEGORY.AMULET, 0).special(), // +2 Prefix Modifier allowed, -2 Suffix Modifier allowed
			new Name("Twisted Amulet", 1, CATEGORY.AMULET, 0).special(), // -1 Prefix Modifier allowed, 2 random instils
			new Name("Pearlescent Amulet", 1, CATEGORY.AMULET, 8), // +7–10% to all Elemental Resistances
			new Name("Gloam Amulet", 2, CATEGORY.AMULET, 0).special(), // -1 Prefix Modifier allowed, +1 Suffix Modifier allowed
			new Name("Jade Amulet", 5, CATEGORY.AMULET, 8), // +10–15 to Dexterity
			new Name("Solar Amulet", 6, CATEGORY.AMULET, 30), // +10–15 to Spirit
			new Name("Bloodstone Amulet", 9, CATEGORY.AMULET, 18), // +30–40 to maximum Life

			new Name("Tenebrous Amulet", 10, CATEGORY.AMULET, 0).special(), // -2 Prefix Modifier allowed, +2 Suffix Modifier allowed
			new Name("Crimson Amulet", 14.7, CATEGORY.AMULET, 0), // 2–4 Life Regeneration per second
			new Name("Azure Amulet", 14.7, CATEGORY.AMULET, 0), // 20–30% increased Mana Regeneration Rate
			new Name("Amber Amulet", 14.7, CATEGORY.AMULET, 8), // +10–15 to Strength
			new Name("Lapis Amulet", 14.7, CATEGORY.AMULET, 8), // +10–15 to Intelligence
			new Name("Lunar Amulet", 14.7, CATEGORY.AMULET, 14), // +20–30 to maximum Energy Shield
			new Name("Gold Amulet", 14.7, CATEGORY.AMULET, 35), // 12–20% increased Rarity of Items found
			new Name("Stellar Amulet", 22.1, CATEGORY.AMULET, 25), // +5–7 to all Attributes

			// https://poe2db.tw/us/Rings#RingsItem
			new Name("Dusk Ring", 1, CATEGORY.RING, 0).special(), // +1 Prefix Modifier allowed, -1 Suffix Modifier allowed
			new Name("Gloam Ring", 1, CATEGORY.RING, 0).special(), // -1 Prefix Modifier allowed, +1 Suffix Modifier allowed
			new Name("Sapphire Ring", 3.5, CATEGORY.RING, 12), // +20–30% to Cold Resistance
			new Name("Ruby Ring", 5, CATEGORY.RING, 8), // +20–30% to Fire Resistance
			new Name("Emerald Ring", 5, CATEGORY.RING, 26), // +120–160 to Accuracy Rating
			new Name("Tenebrous Ring", 5.5, CATEGORY.RING, 0).special(), // -2 Prefix Modifier allowed, +2 Suffix Modifier allowed
			new Name("Breach Ring", 8, CATEGORY.RING, 40), // Maximum Quality is 40%
			new Name("Prismatic Ring", 9.5, CATEGORY.RING, 35), // +7–10% to all Elemental Resistances

			new Name("Topaz Ring", 12.4, CATEGORY.RING, 16), // +20–30% to Lightning Resistance
			new Name("Unset Ring", 12.4, CATEGORY.RING, 44), // Grants 1 additional Skill Slot
			new Name("Amethyst Ring", 13.2, CATEGORY.RING, 20), // +7–13% to Chaos Resistance
			new Name("Iron Ring", 14.7, CATEGORY.RING, 0), // Adds 1 to 4 Physical Damage to Attacks
			new Name("Lazuli Ring", 14.7, CATEGORY.RING, 0), // +20–30 to maximum Mana
			new Name("Penumbra Ring", 14.7, CATEGORY.RING, 0).special(), // +2 Prefix Modifier allowed, -2 Suffix Modifier allowed
			new Name("Pearl Ring", 14.7, CATEGORY.RING, 32), // 7–10% increased Cast Speed
			new Name("Gold Ring", 14.7, CATEGORY.RING, 40), // 6–15% increased Rarity of Items found

			// https://poe2db.tw/us/Belts#BeltsItem
			new Name("Utility Belt", 5, CATEGORY.BELT, 55), // 20% of Flask Recovery applied Instantly
			new Name("Plate Belt", 6.5, CATEGORY.BELT, 25), // +140–180 to Armour
			new Name("Heavy Belt", 8.5, CATEGORY.BELT, LEVEL_HEAVY_BELT), // 20–30% increased Stun Threshold

			new Name("Ornate Belt", 29.4, CATEGORY.BELT, 31), // 10–15% reduced Charm Charges used
			new Name("Mail Belt", 29.4, CATEGORY.BELT, 40), // 10–15% reduced Flask Charges used
			new Name("Double Belt", 29.4, CATEGORY.BELT, 44), // 20–30% increased Charm Charges gained
			new Name("Fine Belt", 29.4, CATEGORY.BELT, 62), // Flasks gain 0.25–0.33 charges per Second
			new Name("Wide Belt", 36.8, CATEGORY.BELT, 14), // 20–30% increased Flask Charges gained
			new Name("Long Belt", 44.1, CATEGORY.BELT, 20), // 15–20% increased Charm Effect Duration
			new Name("Linen Belt", 103, CATEGORY.BELT, 0), // 30–40% increased Mana Recovery from Flasks
			new Name("Rawhide Belt", 118, CATEGORY.BELT, 0), // 30–40% increased Life Recovery from Flasks

			// https://poe2db.tw/us/Flasks#Flask
			new Name("Lesser Life Flask", 1, CATEGORY.FLASK_LIFE, 0),
			new Name("Lesser Mana Flask", 1, CATEGORY.FLASK_MANA, 0),
			new Name("Medium Life Flask", 1, CATEGORY.FLASK_LIFE, 4),
			new Name("Medium Mana Flask", 1, CATEGORY.FLASK_MANA, 4),
			new Name("Greater Life Flask", 1, CATEGORY.FLASK_LIFE, 10),
			new Name("Greater Mana Flask", 1, CATEGORY.FLASK_MANA, 10),
			new Name("Grand Life Flask", 1, CATEGORY.FLASK_LIFE, 16),
			new Name("Grand Mana Flask", 1, CATEGORY.FLASK_MANA, 16),
			new Name("Giant Life Flask", 1, CATEGORY.FLASK_LIFE, 23),
			new Name("Giant Mana Flask", 1, CATEGORY.FLASK_MANA, 23),
			new Name("Colossal Life Flask", 1, CATEGORY.FLASK_LIFE, 30),
			new Name("Colossal Mana Flask", 1, CATEGORY.FLASK_MANA, 30),
			new Name("Gargantuan Life Flask", 1, CATEGORY.FLASK_LIFE, 40),
			new Name("Gargantuan Mana Flask", 1, CATEGORY.FLASK_MANA, 40),
			new Name("Transcendent Life Flask", 1, CATEGORY.FLASK_LIFE, 50),
			new Name("Transcendent Mana Flask", 1, CATEGORY.FLASK_MANA, 50),

			new Name("Ultimate Mana Flask", 14.7, CATEGORY.FLASK_MANA, LEVEL_ULTIMATE_FLASK),
			new Name("Ultimate Life Flask", 44.1, CATEGORY.FLASK_LIFE, LEVEL_ULTIMATE_FLASK),

			// https://poe2db.tw/us/Charms#CharmsItem
			new Name("Ruby Charm", 1, CATEGORY.CHARM, 5), // 20/40, 4s, +25% to Fire Resistance
			new Name("Sapphire Charm", 1, CATEGORY.CHARM, 5), // 20/40, 4s, +25% to Cold Resistance
			new Name("Topaz Charm", 1, CATEGORY.CHARM, 5), // 20/40, 4s, +25% to Lightning Resistance
			new Name("Grounding Charm", 1, CATEGORY.CHARM, 32), // 30/40, 3s, Grants Immunity to Shock
			new Name("Silver Charm", 3, CATEGORY.CHARM, 10), // 20/40, 3s, Your speed is unaffected by Slows
			new Name("Stone Charm", 4, CATEGORY.CHARM, 8), // 20/40, 3s, Cannot be Stunned
			new Name("Thawing Charm", 4, CATEGORY.CHARM, 12), // 40/40, 3s, Grants Immunity to Freeze
			new Name("Antidote Charm", 5, CATEGORY.CHARM, 24), // 20/40, 3s, Grants Immunity to Poison
			new Name("Golden Charm", 5, CATEGORY.CHARM, 50), // 80/80, 1s, 15% increased Rarity of Items found
			new Name("Dousing Charm", 6, CATEGORY.CHARM, 32), // 30/40, 3s, Grants Immunity to Ignite
			new Name("Staunching Charm", 9.9, CATEGORY.CHARM, 18), // 30/40, 3s, Grants Immunity to Bleeding

			new Name("Amethyst Charm", 10, CATEGORY.CHARM, 40), // 30/40, 4s, +18% to Chaos Resistance
		);

		return nameManager
			.categories(categories)
			.value(valueMin, valueMax)
			.dropLevel(dropLevel, dropLevelOperator);
	}

	static getUniques(min = undefined, max = undefined) {
		return new NameManager(
			// https://poe2db.tw/us/Unique_item
			// Weapons
			new Name("Aberrant Sledge", 5 * PRICE_DIV), // Twisted Empyrean
			new Name("Acrid Wand", 1), // Cursecarver
			new Name("Aeonic Quarterstaff", 28.7), // Collapsing Horizon
			new Name("Arced Blade", 1), // Edge of Confluence, Hiltless (1)
			new Name("Artillery Bow", 0.27), // Fairgraves' Curse
			new Name("Ashbark Talisman", 28.7), // Fury of the King
			new Name("Ashen Staff", 1), // Dusk Vigil
			new Name("Attuned Wand", 1), // Lifesprig
			new Name("Barbed Spear", 4.9), // Saitha's Spear
			new Name("Barrier Quarterstaff", 1), // Ako's Answer
			new Name("Bastard Sword", 1), // Shiversting
			new Name("Bloodletting Dagger", 7), // Viper's Pledge
			new Name("Bone Wand", 0.27), // Sanguine Diviner
			new Name("Changeling Talisman", 1), // Amor Mandragora
			new Name("Chiming Staff", 1), // The Burden of Shadows, Sire of Shards (0.27)
			new Name("Chronal Sceptre", 14.3), // The Sands of Time
			new Name("Clasped Sceptre", 1), // Death's Hand
			new Name("Commander Sword", 1.52 * PRICE_DIV), // Benevolence
			new Name("Composite Bow", 86), // Doomfletch
			new Name("Condemned Talisman", 28.7), // Zalatl's Ire
			new Name("Conscripted Instrument", 10), // Penance
			new Name("Construct Hammer", 2), // Goldshaper
			new Name("Covetous Blade", 143), // Sable Edge
			new Name("Crescent Quarterstaff", 1), // Matsya
			new Name("Crone Knife", 1), // Seske's Spoon
			new Name("Crude Bow", 1), // Widowhail
			new Name("Crumbling Maul", 1), // Quecholli
			new Name("Cultist Greathammer", 0.27), // The Empty Roar
			new Name("Cursed Blade", 4 * PRICE_DIV), // Makoto
			new Name("Desolate Crossbow", 3), // The Last Lament
			new Name("Druidic Staff", 1), // Ervig's Cane
			new Name("Dualstring Bow", 1), // Death's Harp
			new Name("Dyad Crossbow", 0.27), // Double Vision
			new Name("Execratus Hammer", 1), // Nebuloch
			new Name("Familial Talisman", 1), // Hysseg's Claw
			new Name("Fanatic Bow", 8.9), // Voltaxic Rift
			new Name("Felled Greatclub", 0.27), // Hoghunt
			new Name("Flanged Mace", 3), // Sadist's Mercy
			new Name("Forge Maul", 0.27), // Trephina
			new Name("Forked Spear", 1), // Tangletongue
			new Name("Frigid Wand", 1), // Shattered Moon
			new Name("Galvanic Wand", 0.27), // Grasp of Undeath
			new Name("Gelid Staff", 1), // Taryn's Shiver
			new Name("Giant Maul", 100), // The Hammer of Faith
			new Name("Glass Shank", 28.7), // Winter's Bite
			new Name("Gothic Quarterstaff", 1), // The Sentry
			new Name("Grand Spear", 14.3), // The Ordained
			new Name("Greatbow", 14.3), // Windripper
			new Name("Hardwood Spear", 10), // Splinter of Lorrata
			new Name("Heartwood Shortbow", 70.6), // Periphery
			new Name("Heavy Bow", 3), // Lioneye's Glare
			new Name("Helix Spear", 3), // Spire of Ire
			new Name("Hunting Spear", 1), // Chainsting
			new Name("Ironhead Spear", 1), // Tyranny's Grip
			new Name("Kalguuran Forgehammer", 1), // Serle's Grit
			new Name("Leaden Greathammer", 1), // Chober Chaber
			new Name("Long Quarterstaff", 5), // Pillar of the Caged God
			new Name("Lumbering Talisman", 1), // Surge of the Tide
			new Name("Makeshift Crossbow", 0.27), // Mist Whisper
			new Name("Marching Mace", 1), // Seeing Stars
			new Name("Morning Star", 143), // Brutus' Lead Sprinkler
			new Name("Nettle Talisman", 1), // Spiteful Floret
			new Name("Oak Greathammer", 4), // Hrimnor's Hymn
			new Name("Omen Sceptre", 0.27), // Font of Power
			new Name("Perching Staff", 14.3), // The Raven's Flock
			new Name("Permafrost Staff", 14.3), // The Whispering Ice
			new Name("Piercing Crossbow", 3), // Ancestral Arbalest
			new Name("Pointed Maul", 4), // Tidebreaker
			new Name("Pronged Spear", 14.3), // Atziri's Contempt
			new Name("Pyrophyte Staff", 14.3), // The Searing Touch
			new Name("Rattling Sceptre", 3), // Hand of Weeping Black, The Dark Defiler (0.27)
			new Name("Ravenous Staff", 3), // The Unborn Lich
			new Name("Recurve Bow", 1), // Splinterheart
			new Name("Reflecting Staff", 1), // Atziri's Rule
			new Name("Roaring Staff", 1), // Screamcatcher
			new Name("Rotwood Oar", 3), // The Watcher in the Dark
			new Name("Runic Fork", 300 * PRICE_DIV), // Runeseeker's Call
			new Name("Sanctuary Sword", 14.3), // Greentusk
			new Name("Seaglass Spear", 3), // Riptide
			new Name("Searing Wand", 14.3), // Ashcaller
			new Name("Shortbow", 6), // Quill Rain
			new Name("Shortsword", 1), // Bluetongue, Redbeak (1)
			new Name("Shrine Sceptre", 100), // Guiding Palm of the Mind, Guiding Palm of the Eye (98.9), Guiding Palm of the Heart (86), Sacred Flame (84.6)
			new Name("Sickle Sword", 1), // Elysium
			new Name("Siphoning Wand", 14.3), // Adonia's Ego
			new Name("Slim Mace", 0.27), // Frostbreath
			// new Name("Smithing Hammer", ), // Wylund's Stake // Doesn't drop
			new Name("Spiked Club", 7), // Trenchtimbre
			new Name("Steelpoint Quarterstaff", 0.27), // Nazir's Judgement
			new Name("Stoic Sceptre", 10), // Sylvan's Effigy
			new Name("Studded Greatclub", 1), // Brain Rattler
			new Name("Sturdy Crossbow", 0.27), // Gatecrasher
			new Name("Temple Maul", 1), // Shyaba
			new Name("Tense Crossbow", 1), // Rampart Raptor
			new Name("Torment Club", 57.3), // Mjölner, Olrovasara (1)
			new Name("Totemic Greatclub", 14.3), // Marohi Erqi
			new Name("Trarthan Cannon", 27.6), // Redemption
			new Name("Tribal Bow", 14.3), // The Flame of Hope
			new Name("Twilight Longsword", 14.3), // Oro's Sacrifice
			new Name("Twisted Wand", 9.8), // Liminal Coil
			new Name("Vampiric Longsword", 3 * PRICE_DIV), // Agnar
			new Name("Vicious Talisman", 1), // The Flesh Poppet
			new Name("Volatile Wand", 0.27), // Enezun's Charge
			new Name("Voltaic Staff", 1), // Earthbound
			new Name("War Spear", 0.27), // Daevata's Wind
			new Name("Warden Bow", 3), // Ironbound
			new Name("Warding Quarterstaff", 5), // Duality
			new Name("Warpick", 1), // Sculpted Suffering
			new Name("Winged Dagger", 4 * PRICE_DIV), // Belmund's Bane
			new Name("Winged Spear", 2.9), // Skysliver
			new Name("Withered Wand", 0.27), // The Wicked Quill
			new Name("Wooden Club", 0.27), // Brynhand's Mark
			new Name("Wrapped Quarterstaff", 0.27), // The Blood Thorn
			new Name("Zealot Bow", 1), // Slivertongue

			// Armour
			new Name("Adorned Coat", 14.7), // Hyrri's Ire
			new Name("Aged Cuffs", 0.26), // Shackles of the Wretched
			new Name("Altar Robe", 2), // The Covenant
			new Name("Ancestral Mail", 1), // Lightning Coil
			new Name("Anchorite Garb", 1), // Redflare Conduit
			new Name("Ancient Leggings", 10), // Decree of Flight
			new Name("Ancient Mail", 1), // Decree of Loyalty
			new Name("Ancient Visor", 11.8), // Decree of Acuity
			new Name("Antler Focus", 1), // Effigy of Cruelty
			new Name("Arcane Raiment", 4), // Silks of Veneration
			new Name("Array Buckler", 73.4), // Sunsplinter
			new Name("Ascetic Garb", 2), // Sorrowshroud
			new Name("Assassin Garb", 3), // Cospri's Will
			new Name("Barricade Tower Shield", 1), // Window to Paradise
			new Name("Beaded Circlet", 1), // Visage of Ayah
			new Name("Blacksteel Tower Shield", 44), // Chernobog's Pillar
			new Name("Blazon Crest Shield", 0.27), // Alkem Eira
			new Name("Bold Sabatons", 1), // Duskblight
			new Name("Bolstered Mitts", 1), // Dreadfist
			new Name("Bone Raiment", 0.94), // Necromantle
			new Name("Braced Sabatons", 1), // Darkray Vectors
			new Name("Braced Tower Shield", 0.27), // Doomgate
			new Name("Brimmed Helm", 73.4), // Greymake
			new Name("Bronze Greaves", 1), // The Infinite Pursuit
			new Name("Buckled Wraps", 1), // Killjoy
			new Name("Burnished Gauntlets", 14.7), // Pledge of Absolution
			new Name("Chain Mail", 0.26), // Coat of Red
			new Name("Chain Tiara", 3 * PRICE_DIV), // Sandstorm Visage
			new Name("Champion Cuirass", 4), // The Brass Dome
			new Name("Chieftain Cuirass", 1), // The Leviathan
			new Name("Cinched Boots", 2), // Atziri's Step
			new Name("Cleric Vestments", 1), // The Mutable Star
			new Name("Cloaked Mail", 1), // Pariah's Embrace
			new Name("Closed Helm", 4), // Assailum, The Honoured Dead (2)
			new Name("Conqueror Plate", 147), // Kaom's Heart
			new Name("Corsair Cap", 1), // The Black Insignia
			new Name("Corvus Mantle", 2), // Sacrosanctum
			new Name("Covered Sabatons", 0.27), // Shankgonne
			new Name("Covert Hood", 5), // Myris Uxor
			new Name("Cowled Helm", 0.27), // The Smiling Knight
			new Name("Crescent Targe", 0.26), // Feathered Fortress
			new Name("Crucible Tower Shield", 308), // Svalinn
			new Name("Crystal Focus", 0.26), // The Eternal Spark
			new Name("Cultist Crown", 1), // Crown of the Pale King
			new Name("Death Mask", 7.9), // Mind of the Council
			new Name("Decorated Helm", 73.4), // The Bringer of Rain
			new Name("Deified Crest Shield", 14.7), // Aegis Aurora
			new Name("Destroyer Mitts", 2), // The Celestial Brace
			new Name("Doubled Gauntlets", 3), // Deathblow
			// new Name("Effigial Tower Shield", ), // The Wailing Wall // Doesn't drop
			new Name("Elementalist Robe", 0.27), // Gloamgown
			new Name("Elite Greathelm", 0.27), // Deidbell
			new Name("Emblem Crest Shield", 1), // Saffell's Frame
			new Name("Embossed Boots", 0.27), // Gamblesprint
			new Name("Embroidered Gloves", 58.7), // Leopold's Applause
			new Name("Engraved Bracers", 29.4), // Horror's Flight
			new Name("Engraved Focus", 1), // Carrion Call
			new Name("Explorer Armour", 3), // Belly of the Beast
			new Name("Exquisite Vest", 1), // The Auspex
			new Name("Face Mask", 1), // Mask of the Sanguimancer
			new Name("Feathered Robe", 0.27), // Bitterbloom
			new Name("Feathered Sandals", 10), // Windscream
			new Name("Feathered Tiara", 1), // Mask of the Stitched Demon
			new Name("Featherweight Boots", 294), // Seven-League Step
			new Name("Felt Cap", 14), // Goldrim
			new Name("Fierce Greathelm", 12), // Blood Price
			new Name("Fine Bracers", 29.4), // Maligaro's Virtuosity
			new Name("Firm Bracers", 1), // Grip of Winter
			new Name("Frayed Shoes", 1), // Nightwalker
			new Name("Full Plate", 0.26), // The Biting Gale
			new Name("Fur Plate", 14.7), // Blackbraid
			new Name("Furtive Wraps", 14.7), // Essentia Sanguis
			new Name("Garment", 117), // Tabula Rasa, Skin of the Loyal (14.7)
			new Name("Gauze Wraps", 5.9), // Plaguefinger
			new Name("Gilded Vestments", 1), // Couture of Crimson
			new Name("Glacial Fortress", 14.7), // Nightfall
			new Name("Gladiator Armour", 0.27), // Daresso's Defiance
			new Name("Gold Circlet", 1), // Atziri's Disdain
			new Name("Goldcast Cuffs", 1), // Blueflame Bracers
			// new Name("Golden Visage", ), // Demigod's Virtue // Doesn't drop
			new Name("Goliath Greathelm", 10), // Abyssus
			new Name("Grand Cuisses", 14.7), // Ab Aeterno
			new Name("Grand Manchettes", PRICE_DIV), // Sine Aequo
			new Name("Grand Regalia", 4 * PRICE_DIV), // Morior Invictus
			new Name("Grand Visage", 4), // Solus Ipse
			new Name("Guarded Helm", 1), // Erian's Cobble
			new Name("Hardwood Targe", 1), // Arvil's Wheel
			new Name("Havoc Raiment", 3), // Cloak of Defiance
			new Name("Heavy Crown", 14.7), // Cornathaum
			new Name("Heraldric Tower Shield", 7), // Redblade Banner
			new Name("Hermit Garb", 1), // Apron of Emiran
			new Name("Heroic Armour", 2), // The Coming Calamity
			new Name("Hewn Mask", 0.27), // The Hollow Mask
			new Name("Hexer's Robe", 1), // The Black Doubt
			new Name("Hooded Mask", 1), // Leer Cast
			new Name("Horned Crown", 0.27), // Bronzebeard
			new Name("Hunter Hood", 14.7), // Elevore
			new Name("Hunting Shoes", 1), // Powertread
			new Name("Intricate Crest Shield", 88.1), // Prism Guardian
			new Name("Intricate Gloves", 0.27), // Demon Stitcher
			new Name("Iron Buckler", 1), // Bloodbarrier
			new Name("Iron Crown", 9.9), // Crown of the Victor
			new Name("Iron Cuirass", 1), // Edyrn's Tusks
			new Name("Iron Greaves", 1), // Corpsewade
			new Name("Jade Tiara", 2), // Scold's Bridle
			new Name("Jewelled Gloves", 1), // Kitoko's Current
			new Name("Jingling Crest Shield", 3), // Crest of Ardura
			new Name("Kalguuran Cuffs", 1), // The Prisoner's Manacles
			new Name("Keth Raiment", 0.27), // Prayers for Rain
			new Name("Knight Armour", 117), // Irongrasp, Perfidy (10), Widow's Reign (1), The Sunken Vessel (0.26)
			new Name("Lace Hood", 1), // Radiant Grief
			new Name("Laced Boots", 1), // Briarpatch
			new Name("Lamellar Mail", 26 * PRICE_DIV), // The Fallen Formation
			new Name("Laminate Buckler", 0.26), // Stalwart Ode
			new Name("Lattice Sandals", 14.7), // Bones of Ullr
			new Name("Lavish Crown", 1.44 * PRICE_DIV), // The Hallowed Monarch
			new Name("Layered Gauntlets", 2), // Aurseize
			new Name("Leather Buckler", 0.27), // Dunkelhalt
			new Name("Leatherbound Hood", 1), // Starkonja's Head
			new Name("Leather Vest", 7 * PRICE_DIV), // The Wanderer, Bristleboar (0.27)
			// new Name("Linen Wraps", ), // Blessed Bonds // Doesn't drop
			new Name("Lizardscale Boots", 1), // Bushwhack
			new Name("Magus Tiara", 3), // Indigon
			new Name("Mail Sabatons", 0.27), // The Knight-errant
			new Name("Mail Vestments", 1), // Icetomb
			new Name("Maji Platemail", 3.37 * PRICE_DIV), // Pragmatism
			new Name("Marabout Garb", 1), // Sierran Inheritance
			new Name("Maraketh Cuirass", 0.27), // Titanrot Cataphract
			new Name("Martyr Crown", 1), // Veil of the Night
			new Name("Monument Greaves", 4), // Kaom's Roots
			new Name("Moulded Mitts", 2 * PRICE_DIV), // Hateforge, Atziri's Acuity (8)
			new Name("Omen Crest Shield", 1), // Rise of the Phoenix, Mahuxotl's Machination (1)
			new Name("Ornate Buckler", 1), // Calgyra's Arc
			new Name("Ornate Gauntlets", 2 * PRICE_DIV), // Death Articulated
			new Name("Ornate Ringmail", 248), // Loreweave
			new Name("Painted Tower Shield", 0.26), // Wulfsbane
			new Name("Pathfinder Coat", 1), // Ashrend
			new Name("Pauascale Gloves", 1), // Nightscale
			// new Name("Pelage Targe", ), // Merit of Service // Doesn't drop
			new Name("Plate Gauntlets", 1), // Valako's Vice
			new Name("Plated Buckler", 0.26), // Rondel de Ezo
			new Name("Plated Vestments", 1), // Voll's Protector
			new Name("Pilgrim Vestments", 1), // Enfolding Dawn
			new Name("Plumed Cap", 58.7), // Alpha's Howl
			new Name("Primal Markings", 1.9), // Forgotten Warden
			new Name("Quilted Vest", 1), // Foxshade
			// new Name("Raider Plate", ), // The Road Warrior // Doesn't drop
			new Name("Rampart Tower Shield", 1), // Lycosidae
			new Name("Reckoner Jacket", 14.7), // Zerphi's Serape
			new Name("Reefsteel Greaves", 0.27), // Torchoak Step
			new Name("Revered Vestments", 1), // Geofri's Sanctuary, The Unleashed (1)
			new Name("Rhoahide Coat", 0.27), // Briskwrap
			new Name("Ridged Buckler", 0.26), // Kaltenhalt
			new Name("Ringmail Gauntlets", 2), // Jarngreipr
			new Name("Riveted Mitts", 29.4), // Treefingers
			new Name("Rogue Armour", 0.27), // The Barrow Dweller
			new Name("Rope Cuffs", 1.9), // Gravebind
			new Name("Rough Greaves", 1), // Legionstride
			new Name("Rusted Cuirass", 0.28), // Bramblejack
			new Name("Rusted Greathelm", 1.1), // Horns of Brynden, Wings of Caelyn (1.1)
			new Name("Sacred Focus", 1.5 * PRICE_DIV), // Rathpith Globe
			new Name("Sacrificial Mantle", 0.94), // Soul Mantle
			new Name("Sacrificial Regalia", 10.5), // Atziri's Splendour
			new Name("Scale Mail", 2.1), // Doryani's Prototype
			new Name("Scholar's Raiment", 1.1), // Vis Mortis
			new Name("Scout's Vest", 0.94), // The Rat Cage
			new Name("Sectioned Bracers", 0.94), // Idle Hands
			new Name("Secured Leggings", 3.2), // Wake of Destruction
			new Name("Serpentscale Coat", 1.1), // Quatl's Molt
			new Name("Shabby Hood", 0.28), // Innsmouth
			new Name("Shaded Mask", 4.2), // Fidelio
			new Name("Shaman Mantle", 28.9), // Reverie
			new Name("Shielded Helm", 0.88), // The Vile Knight
			new Name("Shrouded Vest", 2.1), // Sands of Silk
			new Name("Sigil Crest Shield", 0.28), // Oaksworn
			new Name("Silk Robe", 2700 * PRICE_DIV), // Temporalis, Cloak of Flame (14.5)
			new Name("Silk Slippers", 0.94), // Wondertrap
			new Name("Smuggler Coat", 3.2), // Queen of the Forest
			new Name("Soldier Greathelm", 0.28), // Ezomyte Peak
			new Name("Solid Mask", 0.94), // The Three Dragons
			new Name("Sombre Gloves", 14.5), // Candlemaker
			new Name("Spiked Buckler", 0.28), // Silverthorne
			new Name("Spined Bracers", 3.2), // Snakebite
			new Name("Spiral Wraps", 28.9), // Hand of Wisdom and Action, Dreamer's Benediction (1.1)
			new Name("Spired Greathelm", 43.3), // Thrillsteel
			new Name("Spiritbone Crown", 3.2), // Keeper of the Arc
			new Name("Splintered Tower Shield", 0.28), // Dionadair
			new Name("Stacked Sabatons", 0.94), // Obern's Bastion
			new Name("Steel Plate", 0.28), // Wandering Reliquary
			new Name("Stitched Gloves", 0.94), // Doedre's Tenure
			new Name("Stocky Mitts", 14.5), // Facebreaker
			new Name("Stone Greaves", 1), // Birth of Fury
			new Name("Straw Sandals", 0.94), // Luminous Pace
			new Name("Strider Vest", 1.1), // Yriel's Fostering
			new Name("Studded Boots", 14.5), // Thunderstep
			new Name("Studded Vest", 0.28), // Dustbloom
			new Name("Suede Bracers", 1.1), // Northpaw
			new Name("Tattered Robe", 10.5), // Ghostwrithe
			new Name("Tempered Mitts", 0.94), // Lochtonial Caress
			new Name("Tenebrous Crown", 2.1), // Vestige of Darkness
			new Name("Tethering Bands", 43 * PRICE_DIV), // The Master's Reach
			new Name("Threaded Shoes", 1.1), // Beetlebite, Ghostmarch (1.1)
			new Name("Tideseer Mantle", 0.94), // Waveshaper
			new Name("Titan Mitts", 0.94), // Caged Mammoth, Empire's Grasp (0.94)
			new Name("Tonal Focus", 0.94), // Serpent's Lesson
			new Name("Torn Gloves", 0.94), // Painter's Servant
			new Name("Tribal Mask", 9.19 * PRICE_DIV), // The Vertex, Glimpse of Chaos (1.1)
			new Name("Trimmed Greaves", 28.9), // Trampletoe
			new Name("Twig Circlet", 0.28), // Crown of Thorns
			new Name("Twig Focus", 0.94), // Deathrattle
			new Name("Utility Wraps", 3.2), // Thunderfist
			new Name("Vaal Cuirass", 1.1), // Greed's Embrace
			new Name("Vaal Tower Shield", 3.2), // The Surrender
			new Name("Velvet Cap", 2.1), // Heatshiver
			new Name("Veiled Mask", 0.94), // Atsak's Sight
			new Name("Venerable Defender", 1.1), // Eyes of the Runefather
			new Name("Vermeil Circlet", 72.3), // Crown of Eyes
			new Name("Viper Cap", 26.2), // Constricting Command
			new Name("Visored Helm", 1.1), // Ironride
			new Name("Voodoo Focus", 1.1), // Apep's Supremacy
			new Name("Votive Raiment", 1.1), // Tetzlapokal's Desire
			new Name("Warrior Greathelm", 0.94), // Corona of the Red Sun
			new Name("Waxed Jacket", 0.94), // Gloomform
			new Name("Wayfarer Jacket", 0.94), // Vow of Naoma
			new Name("Wicker Tiara", 0.28), // The Devouring Diadem
			new Name("Wooden Buckler", 0.28), // Nocturne
			new Name("Woven Focus", 0.94), // Threaded Light
			new Name("Wrapped Greathelm", 0.94), // Black Sun Crest
			new Name("Wrapped Sandals", 2.1), // Wanderlust

			// Other
			new Name("Abyssal Signet", 14.2).special(), // Grip of Kulemak
			new Name("Amber Amulet", 56.8), // Xoph's Blood, Carnage Heart (5), Revered Resin (1)
			new Name("Amethyst Charm", 13.9), // Forsaken Bangle
			new Name("Amethyst Ring", 142), // Original Sin, Blackflame (28.4), Veilpiercer (2), Ming's Heart (1)
			new Name("Anemic Flask", 1.74 * PRICE_DIV), // Cradle of Blood
			new Name("Antidote Charm", 1), // Arakaali's Gift
			new Name("Azure Amulet", 1), // The Everlasting Gaze, Ungil's Harmony (0.26)
			new Name("Bloodstone Amulet", 28.4), // Yoke of Suffering, Dreadroar (1), The Anvil (1)
			new Name("Blunt Quiver", 0.26), // Rearguard
			new Name("Broadhead Quiver", 14.7), // Asphyxia's Wrath
			new Name("Crimson Amulet", 1), // Idol of Uldurn, Igniferis (1)
			new Name("Double Belt", 1), // Bijouborne
			new Name("Dousing Charm", 5), // Beira's Anguish
			new Name("Emerald Ring", 3), // Thief's Torment, Death Rush (1), Vigilant View (1)
			new Name("Fine Belt", 3.9), // Shavronne's Satchel, Darkness Enthroned (1)
			new Name("Fire Quiver", 0.26), // Blackgleam
			new Name("Gargantuan Life Flask", 2), // Blood of the Warrior
			new Name("Gargantuan Mana Flask", 319), // Lavianga's Spirits
			new Name("Gold Amulet", 3.9), // Serpent's Egg, Bonemeld (1), Eye of Chayula (1)
			new Name("Gold Ring", 59.5), // Ventor's Gamble, Andvarius (56.8), Perandus Seal (1)
			new Name("Golden Charm", 163 * PRICE_DIV), // Rite of Passage
			new Name("Grounding Charm", 5), // The Black Cat
			new Name("Heavy Belt", 288 * PRICE_DIV), // Headhunter, Waistgate (1), Zerphi's Genesis (1)
			new Name("Iron Ring", 3), // Blackheart, Prized Pain (2), Icefang Orbit (1), Venopuncture (1)
			new Name("Jade Amulet", 85.1), // Defiance of Destiny, Surefooted Sigil (14.2), Choir of the Storm (3)
			new Name("Lapis Amulet", 8.9), // The Pandemonius, Vile Communion (1), Ligurium Talisman (1), Stone of Lazhwar (1)
			new Name("Lazuli Ring", 3), // Doedre's Damning, Seed of Cataclysm (2), Glowswarm (1)
			new Name("Linen Belt", 1), // Keelhaul, Midnight Braid (1)
			new Name("Loaded Belt", 3), // Belmund's Bandolier
			new Name("Long Belt", 1), // Soul Tether
			new Name("Lunar Amulet", 2), // Nighthowl, Rondel of Fragility (1)
			new Name("Mail Belt", 14.2), // Coward's Legacy
			new Name("Ornate Belt", 3), // Ryslatha's Coil, Siegebreaker (1)
			new Name("Pearl Ring", 5), // Snakepit, Evergrasping Ring (1), Heartbound Loop (1)
			new Name("Penetrating Quiver", 2), // Spinehail, Drillneck (1)
			new Name("Plate Belt", 14.2), // Solerai's Radiance, Molten Tenet (5), Goregirdle (1)
			new Name("Primed Quiver", 73.4), // Cadiro's Gambit
			new Name("Prismatic Ring", 2.81 * PRICE_DIV), // The Taming, Gifts from Above (1)
			new Name("Rawhide Belt", 1), // Meginord's Girdle, Umbilicus Immortalis (0.26)
			new Name("Ring", 48.1 * PRICE_DIV), // Kalandra's Touch, Eshtera's Path (5 div), Safrin's Resolve (5 div), Zaida's Longevity (1 div)
			new Name("Ruby Charm", 2), // Ngamahu's Chosen
			new Name("Ruby Ring", 1), // Blistering Bond, Cracklecreep (1)
			new Name("Sacral Quiver", 8.4), // The Lethal Draw
			new Name("Sapphire Charm", 1), // Breath of the Mountains
			new Name("Sapphire Ring", 141), // Dream Fragments, Polcirkeln (1), Whisper of the Brotherhood (1)
			new Name("Scarlet Pendant", 3), // Reins of the Lord
			new Name("Silver Charm", 1.58 * PRICE_DIV), // The Fall of the Axe
			new Name("Solar Amulet", 56.8), // Fireflower, Immaculate Adherence (7.8), Beacon of Azis (1)
			new Name("Staunching Charm", 3.9), // Sanguis Heroum
			new Name("Stellar Amulet", 1.05 * PRICE_DIV), // Astramentis, Hinekora's Will (56.8), Fellflight (9), Strugglescream (8.8), Hinekora's Sight (5), Fixation of Yix (2)
			new Name("Stone Charm", 171), // For Utopia
			new Name("Thawing Charm", 41.8), // Nascent Hope
			new Name("Topaz Charm", 1), // Valako's Roar
			new Name("Topaz Ring", 2), // Levinstone, Call of the Brotherhood (1), The Burrower (1)
			new Name("Toxic Quiver", 1.1), // Murkshaft
			new Name("Transcendent Mana Flask", 83.7), // Uhtred's Chalice
			new Name("Two-Stone Ring", 99.3), // Berek's Grip, Berek's Pass (28.4), Berek's Respite (28.4)
			new Name("Ultimate Life Flask", 13.9), // Olroth's Resolve, Opportunity (9)
			new Name("Ultimate Mana Flask", 27.9), // Melting Maelstrom
			new Name("Unset Ring", 10 * PRICE_DIV), // Bursting Decay
			new Name("Utility Belt", 454 * PRICE_DIV), // Mageblood, Ingenuity (2), Cat O' Nine Tails (1)
			new Name("Veridical Chain", 14.2), // Eventide Petals
			new Name("Visceral Quiver", 1.1), // Beyond Reach
			new Name("Volant Quiver", 3.2), // The Thaumic Draw
			new Name("Wide Belt", 274 * PRICE_DIV), // The Gnashing Sash, Byrnabas (28.4), Birthright Buckle (1)
		).value(min, max);
	}
	static getChanceBases(min = undefined, max = undefined) {
		return new NameManager(
			new Name("Tribal Mask", 0.26), // The Vertex // Trade site price for uncorrupted, not on poe.ninja
			new Name("Wide Belt", 0.26), // The Gnashing Sash //NOTE May not be chanceable but people buy anyway // Trade site price for uncorrupted, not on poe.ninja

			new Name("Heavy Belt", 1), // Headhunter // Trade site price for uncorrupted, not on poe.ninja
			new Name("Martyr Crown", 1), // Veil of the Night // Trade site price for uncorrupted, not on poe.ninja
			new Name("Silver Charm", 1), // The Fall of the Axe // Trade site price for uncorrupted, not on poe.ninja
			new Name("Viper Cap", 1), // Constricting Command // Trade site price for uncorrupted, not on poe.ninja
		).value(min, max);
	}
	// Price of normal belts, for using Omen of the Ancients to get Headhunter
	static getAncientsPrice() {
		return 1;
	}
	static getUniqueJewels(min = undefined, max = undefined) {
		return new NameManager(
			// https://poe2db.tw/Jewels#JewelsUnique
			new Name("Diamond", 29 * PRICE_DIV), // Pale Sovereign's Demand, Controlled Metamorphosis (1 div), Megalomaniac (1 div), The Adorned (290), Heart of the Well (287), Flesh Crucible (72.5), From Nothing (14.5), Prism of Belief (1)
			new Name("Emerald", 4.59 * PRICE_DIV), // Grand Spectrum
			new Name("Ruby", 38 * PRICE_DIV), // Grand Spectrum, Split Personality (6 div)
			new Name("Sapphire", 439 * PRICE_DIV), // Voices, Grand Spectrum (13 div)
			new Name("Time-Lost Diamond", 3.55 * PRICE_DIV), // Against the Darkness
			new Name("Timeless Jewel", PRICE_DIV), // Undying Hate, Heroic Tragedy (145)
		).value(min, max);
	}
	static getUniqueTablets(min = undefined, max = undefined) {
		return new NameManager(
			// https://poe2db.tw/us/Tablet#TabletUnique
			new Name("Breach Tablet", 2), // Wraeclast Besieged
			new Name("Delirium Tablet", 9.9), // Clear Skies
			new Name("Ritual Tablet", 58.7), // Freedom of Faith
			new Name("Irradiated Tablet", 6.22 * PRICE_DIV), // The Grand Project, Visions of Paradise (3 div), Anoint in Blood (147), Mastered Domain (4)
			new Name("Overseer Tablet", 29.4), // Season of the Hunt, Cruel Hegemony (2)
			new Name("Abyss Tablet", 279), // Unforeseen Consequences
			// new Name("Expedition Tablet", ), // Forgotten By Time // Doesn't drop
		).value(min, max);
	}
	static getUniqueRelics(min = undefined, max = undefined) {
		return new NameManager(
			// https://poe2db.tw/us/Relics#RelicsUnique_Unique
			new Name("Amphora Relic", 1), // The Peacemaker's Draught
			new Name("Vase Relic", 3 * PRICE_DIV), // The Desperate Alliance
			new Name("Seal Relic", 2.9), // The Changing Seasons
			new Name("Tapestry Relic", 1), // The Burden of Leadership
			new Name("Incense Relic", 2440 * PRICE_DIV), // The Last Flame
			// new Name("Coffer Relic", ), // The Remembered Tales // Doesn't drop
		).value(min, max);
	}

	// Inclusive of min, exclusive of max
	value(min = null, max = null) {
		let names = this.names.filter((name) => {
			// Special case: If min and max are the same, do exact match
			if (min !== null && max !== null && min === max && name.value === min) return true;

			return (min === null || name.value >= min) && (max === null || name.value < max);
		});
		return new NameManager(...names);
	}

	categories(categoriesToMatch) {
		if (categoriesToMatch === null) return this;

		let names = this.names.filter((name) => {
			return name.category === null || name.category.containsLoose(categoriesToMatch);
		});
		return new NameManager(...names);
	}

	dropLevel(dropLevel, operator = OPERATOR.EXACT) {
		if (dropLevel === null) return this;

		let names = this.names.filter((name) => {
			switch (operator) {
				case OPERATOR.EQUAL:
				case OPERATOR.EXACT:
					return name.dropLevel === dropLevel;
				case OPERATOR.NE:
					return name.dropLevel !== dropLevel;
				case OPERATOR.LTE:
					return name.dropLevel <= dropLevel;
				case OPERATOR.GTE:
					return name.dropLevel >= dropLevel;
				case OPERATOR.LT:
					return name.dropLevel < dropLevel;
				case OPERATOR.GT:
					return name.dropLevel > dropLevel;
				default:
					console.error("ERR NameManager#compare() received unknown operator:");
					console.error(operator);
					throw new Error();
			}
		});
		return new NameManager(...names);
	}

	isFlag(flag, has = true) {
		return new NameManager(
			...this.names.filter((name) => name.isFlag(flag) === has)
		);
	}
	isBad(has = undefined) {
		return this.isFlag(Name.FLAG_BAD, has);
	}
	isNoMap(has = undefined) {
		return this.isFlag(Name.FLAG_NO_MAP, has);
	}
	isSpecial(has = undefined) {
		return this.isFlag(Name.FLAG_SPECIAL, has);
	}
	isClass(has = undefined) {
		return this.isFlag(Name.FLAG_CLASS, has);
	}

	isEndgame(is = true) {
		return new NameManager(
			...this.names.filter((name) => name.isEndgame() === is)
		);
	}

	getLevelBreakpoints() {
		/*
		Split drop levels into non-endgame and endgame levels.

		Ignore all endgame levels above the lowest, as we don't do further hides past said lowest.
		Ignore the lowest level in each category, as there is nothing to hide yet at that lowest
		breakpoint.

		If a category has only endgame levels, we ignore it as no leveling hiding is needed.
		*/

		let mapNonEndgame = new Map();
		let mapEndgame = new Map();

		// For each category, store its drop levels accordingly
		for (let name of this.names) {
			let map = mapNonEndgame;
			if (name.isEndgame()) map = mapEndgame;

			if (!map.has(name.category)) {
				map.set(name.category, new Set());
			}
			map.get(name.category).add(name.dropLevel);
		}
		// If the key exists, its set will not be empty

		// For each non-endgame category, merge the appropriate levels and store them
		let levels = new Set();
		for (let [key, set] of mapNonEndgame) {
			let setBoth = new Set(set);

			let setEndgame = mapEndgame.get(key) ?? null;
			if (setEndgame !== null) {
				let arrayEndgame = [...setEndgame];
				arrayEndgame.sort();
				setBoth.add(arrayEndgame[0]);
			}

			let array = [...setBoth];
			array.sort();
			setBoth.delete(array[0]);

			setBoth.forEach((level) => levels.add(level));
		}

		return [...levels].sort((a, b) => b - a); // Descending
	}

	// Whether the item is sufficiently high drop level
	isCloseDrop(areaLevel, maxGap, is = true) {
		// For each category, store its drop levels
		let map = new Map();
		for (let name of this.names) {
			// Ignore anything above areaLevel as we can't obtain those
			if (name.dropLevel > areaLevel) continue;

			// Use Set for no duplicates
			if (!map.has(name.category)) {
				map.set(name.category, new Set());
			}
			let set = map.get(name.category);
			set.add(name.dropLevel);
		}
		// If the key exists, its set will not be empty

		// For each category, sort set to find lowest acceptable drop level (inclusive)
		for (let [key, set] of map) {
			let array = [...set];
			array.sort((a, b) => b - a); // Descending

			let targetIndex = Math.min(0 + maxGap, array.length - 1);
			// Replace values with target drop level
			map.set(key, array[targetIndex]);
		}

		// Use map to filter current names
		return new NameManager(
			...this.names.filter((name) => {
				return (
					!map.has(name.category) // All the category's drop levels are higher than area level; this name's drop level is sufficiently high
					|| name.dropLevel >= map.get(name.category)
					|| name.isEndgame()
				) === is;
			})
		);
	}

	export() {
		this.names.sort((a, b) => a.compare(b));
		return new StringList(
			...this.names.map(name => name.name)
		);
	}
}
export const TIER = NameManager.TIER;
