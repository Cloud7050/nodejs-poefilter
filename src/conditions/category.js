import { StringList } from "./stringList.js";

// https://poe2db.tw/us/Items

//// With rarity
// Class weapons


// Other weapons
const SCEPTRE = new StringList("Sceptres");
const WAND = new StringList("Wands");
const MAIN_CASTER_ONE = new StringList(SCEPTRE, WAND);
const STAFF = new StringList("Staves");
const MAIN_CASTER_TWO = new StringList(STAFF);
const MAIN_CASTER = new StringList(MAIN_CASTER_ONE, MAIN_CASTER_TWO);

const DAGGER = new StringList("Daggers");
const ONE_HANDED_MACE = new StringList("One Hand Maces");
const ONE_HANDED_SWORD = new StringList("One Hand Swords");
const SPEAR = new StringList("Spears");
const MAIN_ATTACKER_ONE = new StringList(DAGGER, ONE_HANDED_MACE, ONE_HANDED_SWORD, SPEAR);
const BOW = new StringList("Bows");
const CROSSBOW = new StringList("Crossbows");
const QUARTERSTAFF = new StringList("Quarterstaves");
const TALISMAN = new StringList("Talismans");
const TRAP = new StringList("Traps");
const TWO_HANDED_MACE = new StringList("Two Hand Maces");
const TWO_HANDED_SWORD = new StringList("Two Hand Swords");
const MAIN_ATTACKER_TWO = new StringList(BOW, CROSSBOW, QUARTERSTAFF, TALISMAN, TRAP, TWO_HANDED_MACE, TWO_HANDED_SWORD);
const MAIN_ATTACKER = new StringList(MAIN_ATTACKER_ONE, MAIN_ATTACKER_TWO);
const MAIN = new StringList(MAIN_CASTER, MAIN_ATTACKER);

const BUCKLER = new StringList("Bucklers");
const SHIELD_AM = new StringList("Tower Shields");
const SHIELD_AM_EV = new StringList("Targes");
const SHIELD_AM_ES = new StringList("Crest Shields");
const SHIELD = new StringList(SHIELD_AM, SHIELD_AM_EV, SHIELD_AM_ES);
const FOCUS = new StringList("Foci");
const QUIVER = new StringList("Quivers");
const OFF = new StringList(BUCKLER, SHIELD, FOCUS, QUIVER);
const WEAPON = new StringList(MAIN, OFF);

const MAIN_CLASS = new StringList(DAGGER, TRAP);
const OFF_CLASS = new StringList(); // Shadow has no offhand
const WEAPON_CLASS =  new StringList(MAIN_CLASS, OFF_CLASS);
const MAIN_OTHER = MAIN.subtract(MAIN_CLASS);
const OFF_OTHER = OFF.subtract(OFF_CLASS);
const WEAPON_OTHER = WEAPON.subtract(WEAPON_CLASS);

const HELMET = new StringList("Helmets");
const BODY = new StringList("Body Armours");
const GLOVES = new StringList("Gloves");
const BOOTS = new StringList("Boots");
const ARMOUR = new StringList(HELMET, BODY, GLOVES, BOOTS);
const SOCKET_ONE = new StringList(MAIN_CASTER_ONE, MAIN_ATTACKER_ONE, BUCKLER, SHIELD, FOCUS, HELMET, GLOVES, BOOTS);
const SOCKET_TWO = new StringList(MAIN_CASTER_TWO, MAIN_ATTACKER_TWO, BODY);
const GEAR_COMMON = new StringList(WEAPON, ARMOUR);

const AMULET = new StringList("Amulets");
const RING = new StringList("Rings");
const JEWELLERY = new StringList(AMULET, RING);
const BELT = new StringList("Belts");
const FLASK_LIFE = new StringList("Life Flasks");
const FLASK_MANA = new StringList("Mana Flasks");
const FLASK = new StringList(FLASK_LIFE, FLASK_MANA);
const CHARM = new StringList("Charms");
const CHARGED = new StringList(FLASK, CHARM);
const GEAR_UNCOMMON = new StringList(JEWELLERY, BELT, CHARGED);
const GEAR = new StringList(GEAR_COMMON, GEAR_UNCOMMON);

const JEWEL = new StringList("Jewels");
const WAYSTONE = new StringList("Waystones");
const TABLET = new StringList("Tablet");
const RELIC = new StringList("Relics");
////

//// Custom
const HELMET_AM = new StringList("Helmets_GREATHELM");
const HELMET_EV = new StringList("Helmets_HOOD_CAP");
const HELMET_ES = new StringList("Helmets_CIRCLET_TIARA");
const HELMET_AM_EV = new StringList("Helmets_HELM");
const HELMET_AM_ES = new StringList("Helmets_CROWN");
const HELMET_EV_ES = new StringList("Helmets_MASK");
const HELMET_ALL = new StringList(HELMET_AM, HELMET_EV, HELMET_ES, HELMET_AM_EV, HELMET_AM_ES, HELMET_EV_ES);

const BODY_AM = new StringList("Body Armours_CUIRASS_PLATE");
const BODY_EV = new StringList("Body Armours_VEST_COAT");
const BODY_ES = new StringList("Body Armours_ROBE_RAIMENT");
const BODY_AM_EV = new StringList("Body Armours_MAIL_ARMOUR");
const BODY_AM_ES = new StringList("Body Armours_VESTMENTS_MANTLE");
const BODY_EV_ES = new StringList("Body Armours_GARB_JACKET");
const BODY_ALL = new StringList(BODY_AM, BODY_EV, BODY_ES, BODY_AM_EV, BODY_AM_ES, BODY_EV_ES);

const GLOVES_AM = new StringList("Gloves_MITTS");
const GLOVES_EV = new StringList("Gloves_BRACERS");
const GLOVES_ES = new StringList("Gloves_GLOVES");
const GLOVES_AM_EV = new StringList("Gloves_GAUNTLETS");
const GLOVES_AM_ES = new StringList("Gloves_CUFFS");
const GLOVES_EV_ES = new StringList("Gloves_WRAPS");
const GLOVES_ALL = new StringList(GLOVES_AM, GLOVES_EV, GLOVES_ES, GLOVES_AM_EV, GLOVES_AM_ES, GLOVES_EV_ES);

const BOOTS_AM = new StringList("Boots_GREAVES");
const BOOTS_EV = new StringList("Boots_BOOTS");
const BOOTS_ES = new StringList("Boots_SANDALS_SLIPPERS");
const BOOTS_AM_EV = new StringList("Boots_SABATONS");
const BOOTS_AM_ES = new StringList("Boots_LEGGINGS");
const BOOTS_EV_ES = new StringList("Boots_SHOES");
const BOOTS_ALL = new StringList(BOOTS_AM, BOOTS_EV, BOOTS_ES, BOOTS_AM_EV, BOOTS_AM_ES, BOOTS_EV_ES);

const ARMOUR_AM = new StringList(HELMET_AM, BODY_AM, GLOVES_AM, BOOTS_AM);
const ARMOUR_EV = new StringList(HELMET_EV, BODY_EV, GLOVES_EV, BOOTS_EV);
const ARMOUR_ES = new StringList(HELMET_ES, BODY_ES, GLOVES_ES, BOOTS_ES);
const ARMOUR_AM_EV = new StringList(HELMET_AM_EV, BODY_AM_EV, GLOVES_AM_EV, BOOTS_AM_EV);
const ARMOUR_AM_ES = new StringList(HELMET_AM_ES, BODY_AM_ES, GLOVES_AM_ES, BOOTS_AM_ES);
const ARMOUR_EV_ES = new StringList(HELMET_EV_ES, BODY_EV_ES, GLOVES_EV_ES, BOOTS_EV_ES);
const ARMOUR_ALL = new StringList(HELMET_ALL, BODY_ALL, GLOVES_ALL, BOOTS_ALL);

const HELMET_CLASS = new StringList(HELMET_EV, HELMET_ES, HELMET_EV_ES);
const BODY_CLASS = new StringList(BODY_EV, BODY_ES, BODY_EV_ES);
const GLOVES_CLASS = new StringList(GLOVES_EV, GLOVES_ES, GLOVES_EV_ES);
const BOOTS_CLASS = new StringList(BOOTS_EV, BOOTS_ES, BOOTS_EV_ES);
const ARMOUR_CLASS =  new StringList(HELMET_CLASS, BODY_CLASS, GLOVES_CLASS, BOOTS_CLASS);
const HELMET_OTHER = HELMET_ALL.subtract(HELMET_CLASS);
const BODY_OTHER = BODY_ALL.subtract(BODY_CLASS);
const GLOVES_OTHER = GLOVES_ALL.subtract(GLOVES_CLASS);
const BOOTS_OTHER = BOOTS_ALL.subtract(BOOTS_CLASS);
const ARMOUR_OTHER = ARMOUR_ALL.subtract(ARMOUR_CLASS);
////

//// No rarity
const CURRENCY = new StringList("Stackable Currency");
const OMEN = new StringList("Omen");
const UNCUT_MAIN = new StringList("Uncut Skill Gems", "Uncut Spirit Gems");
const UNCUT_SUPPORT = new StringList("Uncut Support Gems");
const UNCUT = new StringList(UNCUT_MAIN, UNCUT_SUPPORT);
const GEM = new StringList("Skill Gems", "Support Gems");
const AUGMENT = new StringList("Augment");
const QUEST = new StringList("Quest Items", "Instance Local Items");

const SEKHEMA = new StringList("Trial Coins");
const CHAOS = new StringList("Inscribed Ultimatum");
const MAP = new StringList("Map Fragments");
const VAULT = new StringList("Vault Keys");
const LOGBOOK = new StringList("Expedition Logbook");
const PINNACLE = new StringList("Pinnacle Keys");
////

export const CATEGORY = {
	SCEPTRE,
	WAND,
	MAIN_CASTER_ONE,
	STAFF,
	MAIN_CASTER_TWO,
	MAIN_CASTER,

	DAGGER,
	ONE_HANDED_MACE,
	ONE_HANDED_SWORD,
	SPEAR,
	MAIN_ATTACKER_ONE,
	BOW,
	CROSSBOW,
	QUARTERSTAFF,
	TALISMAN,
	TRAP,
	TWO_HANDED_MACE,
	TWO_HANDED_SWORD,
	MAIN_ATTACKER_TWO,
	MAIN_ATTACKER,
	MAIN,

	BUCKLER,
	SHIELD_AM,
	SHIELD_AM_EV,
	SHIELD_AM_ES,
	SHIELD,
	FOCUS,
	QUIVER,
	OFF,
	WEAPON,

	MAIN_CLASS,
	OFF_CLASS,
	WEAPON_CLASS,
	MAIN_OTHER,
	OFF_OTHER,
	WEAPON_OTHER,

	HELMET,
	BODY,
	GLOVES,
	BOOTS,
	ARMOUR,
	SOCKET_ONE,
	SOCKET_TWO,
	GEAR_COMMON,

	AMULET,
	RING,
	JEWELLERY,
	BELT,
	FLASK_LIFE,
	FLASK_MANA,
	FLASK,
	CHARM,
	CHARGED,
	GEAR_UNCOMMON,
	GEAR,

	JEWEL,
	WAYSTONE,
	TABLET,
	RELIC,

	CURRENCY,
	OMEN,
	UNCUT_MAIN,
	UNCUT_SUPPORT,
	UNCUT,
	GEM,
	AUGMENT,
	QUEST,

	SEKHEMA,
	CHAOS,
	MAP,
	VAULT,
	LOGBOOK,
	PINNACLE,
};

export const CATEGORY_CUSTOM = {
	HELMET_AM,
	HELMET_EV,
	HELMET_ES,
	HELMET_AM_EV,
	HELMET_AM_ES,
	HELMET_EV_ES,
	HELMET_ALL,

	BODY_AM,
	BODY_EV,
	BODY_ES,
	BODY_AM_EV,
	BODY_AM_ES,
	BODY_EV_ES,
	BODY_ALL,

	GLOVES_AM,
	GLOVES_EV,
	GLOVES_ES,
	GLOVES_AM_EV,
	GLOVES_AM_ES,
	GLOVES_EV_ES,
	GLOVES_ALL,

	BOOTS_AM,
	BOOTS_EV,
	BOOTS_ES,
	BOOTS_AM_EV,
	BOOTS_AM_ES,
	BOOTS_EV_ES,
	BOOTS_ALL,

	ARMOUR_AM,
	ARMOUR_EV,
	ARMOUR_ES,
	ARMOUR_AM_EV,
	ARMOUR_AM_ES,
	ARMOUR_EV_ES,
	ARMOUR_ALL,

	HELMET_CLASS,
	BODY_CLASS,
	GLOVES_CLASS,
	BOOTS_CLASS,
	ARMOUR_CLASS,
	HELMET_OTHER,
	BODY_OTHER,
	GLOVES_OTHER,
	BOOTS_OTHER,
	ARMOUR_OTHER,
};
