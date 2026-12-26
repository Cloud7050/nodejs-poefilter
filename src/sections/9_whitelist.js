import { CATEGORY } from "../conditions/category.js";
import { Comparison } from "../conditions/comparison.js";
import { RARITY } from "../conditions/conditionSet.js";
import { NameManager } from "../conditions/nameManager.js";
import { OPERATOR } from "../conditions/operator.js";
import { LEVEL_BIS, LEVEL_BIS_FLASK, LEVEL_BIS_LAKE, LEVEL_BIS_VESSEL, LEVEL_BIS_WAND_STAFF, LEVEL_HEAVY_BELT, LEVEL_T15, PAIR_GEAR, VALUE_BAD } from "../constants.js";
import { EffectSet } from "../effects/effectSet.js";

// Stop filter here; never hide these. Then need not account for them when hiding
export function sectionWhitelist(filter, isGoldRares) {
	filter.header(9, "WHITELIST");

	leveling(filter);

	chance(filter);
	ancients(filter);
	special(filter);

	other(filter);

	outline(filter);

	if (isGoldRares) goldRares(filter);
}

function leveling(filter) {
	filter.comment("Leveling: Whitelist fodder for salvage/disenchant");
	filter.multiWhitelist((c) => { // Sockets
		c.areaLevel = new Comparison(LEVEL_T15, OPERATOR.LT);
		c.hasSockets(1);
	}, (c) => { // Quality (normally under outline section)
		c.areaLevel = new Comparison(LEVEL_T15, OPERATOR.LT);
		c.hasQuality(5);
	}, (c) => { // Any uniques for chance shards
		c.areaLevel = new Comparison(LEVEL_T15, OPERATOR.LT);
		c.rarity = new Comparison(RARITY.UNIQUE);
	});

	filter.comment("Leveling: Whitelist any corrupted");
	filter.multiWhitelist((c) => {
		c.areaLevel = new Comparison(LEVEL_T15, OPERATOR.LT);
		c.isCorrupted = true;
	});
}

// Chance bases
function chance(filter) {
	filter.comment("Whitelist chance bases");
	filter.priceBlocks((c, e, min, max, effect) => {
		c.names = new Comparison(NameManager.getChanceBases(VALUE_BAD).value(min, max));
		c.rarity = new Comparison(RARITY.NORMAL);
		c.isCorrupted = false;

		effect(PAIR_GEAR, EffectSet.INDEX_WISDOM);
	});
}
function ancients(filter) {
	filter.comment("Whitelist Omen of the Ancients bases");
	let price = NameManager.getAncientsPrice();
	if (price < VALUE_BAD) return;

	// Resize & whitelist
	filter.multiBlock((c) => { // Omen of the Ancients → Heavy Belt // https://www.pathofexile.com/trade2/search/poe2/Fate%20of%20the%20Vaal/D6QzEE7dH5
		c.categories(CATEGORY.BELT);
		c.rarity = new Comparison(RARITY.NORMAL);
		c.ilvl = new Comparison(LEVEL_HEAVY_BELT, OPERATOR.GTE);
		c.isCorrupted = false;
	}, (e) => {
		e.colourWisdom(PAIR_GEAR).sizeForPrice(price);
	});
}

function special(filter) {
	filter.comment("Whitelist drops from specific content");
	filter.multiWhitelist((c) => {
		c.names = new Comparison(NameManager.getGear().isSpecial());
		c.ilvl = new Comparison(LEVEL_BIS_LAKE, OPERATOR.GTE);
	}, (c) => {
		c.names = new Comparison(NameManager.getUniques().isSpecial());
		c.ilvl = new Comparison(LEVEL_BIS_VESSEL, OPERATOR.GTE);
	});
}

function other(filter) {
	filter.comment("Whitelist high tier");
	filter.multiWhitelist((c) => {
		c.names = new Comparison(NameManager.getGear(null, VALUE_BAD));
		c.isMaxTier();
	});
}

// Whitelist logic for items from outline section
function outline(filter) {
	filter.comment("Whitelist corrupted");
	filter.multiWhitelist((c) => { // Unique potentially sanctified by corruption
		c.rarity = new Comparison(RARITY.UNIQUE);
		c.isCorrupted = true;
	});

	filter.comment("Whitelist enchanted");
	filter.multiWhitelist((c) => { // Potentially instilled amulet
		c.categories(CATEGORY.AMULET);
		c.isEnchanted = true;
	}, (c) => { // Corruption enchanted rare with at least 4 mods
		c.rarity = new Comparison(RARITY.RARE);
		c.isEnchanted = true;
		c.hasModCount(4, OPERATOR.GTE);
	}, (c) => { // Corruption enchanted unique
		c.rarity = new Comparison(RARITY.UNIQUE);
		c.isEnchanted = true;
	});

	filter.comment("Whitelist incursion corruptions");
	filter.multiWhitelist((c) => {
		c.isCorruptedTwice = true;
	}, (c) => {
		c.isIncursionMod = true;
	});

	filter.comment("Whitelist BiS ilvl");
	filter.multiWhitelist((c) => {
		c.categories(CATEGORY.GEAR_COMMON.subtract(CATEGORY.WAND, CATEGORY.STAFF), CATEGORY.JEWELLERY, CATEGORY.BELT);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
		c.ilvl = new Comparison(LEVEL_BIS, OPERATOR.GTE);
	}, (c) => {
		c.categories(CATEGORY.WAND, CATEGORY.STAFF, CATEGORY.CHARM);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
		c.ilvl = new Comparison(LEVEL_BIS_WAND_STAFF, OPERATOR.GTE);
	}, (c) => {
		c.categories(CATEGORY.FLASK);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
		c.ilvl = new Comparison(LEVEL_BIS_FLASK, OPERATOR.GTE);
	});

	filter.comment("Whitelist good mods");
	filter.multiWhitelist((c) => {
		c.categories(CATEGORY.MAIN);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.goodModMainhand(true);
	}, (c) => {
		c.categories(CATEGORY.OFF);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.goodModOffhand(true);
	}, (c) => {
		c.categories(CATEGORY.ARMOUR);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.goodModArmour(true);
	}, (c) => {
		c.categories(CATEGORY.GEAR_UNCOMMON);
		c.names = new Comparison(NameManager.getGear(c, VALUE_BAD));
		c.goodModUncommon(true);
	});

	filter.comment("Whitelist any exceptional-like, charm with quality");
	filter.multiWhitelist((c) => { // Charm with quality
		c.categories(CATEGORY.CHARM);
		c.hasQuality();
	}, (c) => { // Excess quality
		c.hasQuality(21);
	}, (c) => { // Extra sockets
		c.categories(CATEGORY.GEAR_UNCOMMON);
		c.hasSockets(1);
	}, (c) => { // Extra sockets
		c.categories(CATEGORY.SOCKET_ONE);
		c.hasSockets(2);
	}, (c) => { // Extra sockets
		c.categories(CATEGORY.SOCKET_TWO);
		c.hasSockets(3);
	});
}

function goldRares(filter) {
	filter.comment("Whitelist gold rares");
	filter.multiWhitelist((c) => {
		c.rarity = new Comparison(RARITY.RARE);
		c.categories(
			// Quivers don't tend to sell for much, for their size
			CATEGORY.GEAR.subtract(CATEGORY.QUIVER)
		);
	}, (c) => {
		c.rarity = new Comparison(RARITY.UNIQUE);
		// Include small-sized uniques to fill inv
		c.categories(CATEGORY.GEAR_UNCOMMON);
	});
}
