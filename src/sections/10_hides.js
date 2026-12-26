import { CATEGORY, CATEGORY_CUSTOM } from "../conditions/category.js";
import { Comparison } from "../conditions/comparison.js";
import { RARITY } from "../conditions/conditionSet.js";
import { NameManager } from "../conditions/nameManager.js";
import { OPERATOR } from "../conditions/operator.js";
import { LEVEL_MAP, LEVEL_NEW, LEVEL_OK, VALUE_BAD } from "../constants.js";

export function sectionHides(filter) {
	filter.header(10, "HIDES");

	// leveling(filter);

	// other(filter);
	// belts(filter);
	// misc(filter);
}

function leveling(filter) {
	filter.comment(`Hide leveling`);

	// All gear
	let gearNames = NameManager.getGear(CATEGORY.GEAR.subtract(CATEGORY.FLASK));
	let gearLevels = gearNames.getLevelBreakpoints();
	gearLevels.forEach((level) => {
		if (level < LEVEL_MAP) {
			filter.multiHide((c) => { // Leveling normal/magic class weapons, class armour
				c.areaLevel = new Comparison(level, OPERATOR.GTE);
				c.names = new Comparison(gearNames.isCloseDrop(level, 0, false));
				c.rarity = new Comparison([RARITY.NORMAL, RARITY.MAGIC]);
			});
		} else {
			// Start hiding fodder rares in maps
			filter.multiHide((c) => { // Leveling class weapons, class armour
				c.areaLevel = new Comparison(level, OPERATOR.GTE);
				c.names = new Comparison(gearNames.isCloseDrop(level, 0, false));
				c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
			});
		}
	})

	// Flasks
	let flaskNames = NameManager.getGear(CATEGORY.FLASK);
	let flaskLevels = flaskNames.getLevelBreakpoints();
	flaskLevels.forEach((level) => {
		filter.multiHide((c) => { // Leveling flasks
			c.areaLevel = new Comparison(level, OPERATOR.GTE);
			c.names = new Comparison(flaskNames.isCloseDrop(level, 0, false));
			c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
		});
	})
}

function other(filter) {
	filter.comment("Hide some other gear");

	filter.multiHide((c) => { // Low ilvl normal/magic other weapons
		c.categories(CATEGORY.WEAPON_OTHER);
		c.rarity = new Comparison([RARITY.NORMAL, RARITY.MAGIC]);
		c.ilvl = new Comparison(LEVEL_OK, OPERATOR.LT);
	}, (c) => { // Low ilvl other weapons
		c.areaLevel = new Comparison(LEVEL_MAP, OPERATOR.GTE); // Start hiding fodder rares in maps
		c.categories(CATEGORY.WEAPON_OTHER);
		c.rarity = new Comparison(RARITY.RARE);
		c.ilvl = new Comparison(LEVEL_OK, OPERATOR.LT);
	}, (c) => { // Low ilvl normal/magic other armour
		c.areaLevel = new Comparison(LEVEL_NEW, OPERATOR.GT); // Start hiding other armour after act 1
		c.categories(CATEGORY.ARMOUR);
		c.names = new Comparison(NameManager.getGear(CATEGORY_CUSTOM.ARMOUR_OTHER));
		c.rarity = new Comparison([RARITY.NORMAL, RARITY.MAGIC]);
		c.ilvl = new Comparison(LEVEL_OK, OPERATOR.LT);
	}, (c) => { // Low ilvl other armour
		c.areaLevel = new Comparison(LEVEL_MAP, OPERATOR.GTE); // Start hiding fodder rares in maps
		c.categories(CATEGORY.ARMOUR);
		c.names = new Comparison(NameManager.getGear(CATEGORY_CUSTOM.ARMOUR_OTHER));
		c.rarity = new Comparison(RARITY.RARE);
		c.ilvl = new Comparison(LEVEL_OK, OPERATOR.LT);
	});
}

function belts(filter) {
	filter.comment("Hide some belts");
	filter.multiHide((c) => { // Lower ilvl belts
		c.areaLevel = new Comparison(LEVEL_MAP, OPERATOR.GTE); // Start hiding fodder rares in maps
		c.categories(CATEGORY.BELT);
		c.rarity = new Comparison(RARITY.RARE);
		c.ilvl = new Comparison(LEVEL_OK, OPERATOR.LT);
	});
}

function misc(filter) {
	filter.comment("Hide remaining corrupts");
	filter.multiHide((c) => {
		c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
		c.isCorrupted = true;
	});

	filter.comment("Hide trash uniques");
	filter.multiHide((c) => {
		c.names = new Comparison(new NameManager(
			NameManager.getUniques(null, VALUE_BAD),
			NameManager.getUniqueRelics(null, VALUE_BAD)
		));
		c.rarity = new Comparison(RARITY.UNIQUE);
	});
}

//TODO Modify all hides as you progress
function weapons(filter, minLevel) {
	// filter.multiHide((c) => { // Too low ilvl (other caster mainhands)
	// 	c.categories(CATEGORY.WAND, CATEGORY.STAFF);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// 	c.ilvl = new Comparison(81, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (class weapons, other attacker mainhands, other offhands)
	// 	c.categories(CATEGORY.WEAPON_CLASS, CATEGORY.MAIN_OTHER_ATTACKER, CATEGORY.OFF_OTHER);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// 	c.ilvl = new Comparison(82, OPERATOR.LT);
	// });
}

function uncommons(filter, minLevel) {
	// filter.multiHide((c) => { // Trash base
	// 	c.names = new Comparison(NameManager.getUncommons(TIER.NEVER, OPERATOR.LTE));
	// 	c.categories(CATEGORY.GEAR_UNCOMMON);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (other+ tier, jewellery)
	// 	c.names = new Comparison(NameManager.getUncommons(TIER.OTHER, OPERATOR.GTE));
	// 	c.categories(CATEGORY.JEWELLERY);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// 	c.ilvl = new Comparison(80, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (charms)
	// 	c.categories(CATEGORY.CHARM);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// 	c.ilvl = new Comparison(81, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (bad tier, jewellery)
	// 	c.names = new Comparison(NameManager.getUncommons(TIER.BAD));
	// 	c.categories(CATEGORY.JEWELLERY);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// 	c.ilvl = new Comparison(82, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (other+ tier, normal belts)
	// 	c.names = new Comparison(NameManager.getUncommons(TIER.OTHER, OPERATOR.GTE));
	// 	c.categories(CATEGORY.BELT);
	// 	c.rarity = new Comparison(RARITY.NORMAL);
	// 	c.ilvl = new Comparison(80, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (bad tier, normal belts)
	// 	c.names = new Comparison(NameManager.getUncommons(TIER.BAD));
	// 	c.categories(CATEGORY.BELT);
	// 	c.rarity = new Comparison(RARITY.NORMAL);
	// 	c.ilvl = new Comparison(82, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (belts)
	// 	c.categories(CATEGORY.BELT);
	// 	c.rarity = new Comparison([RARITY.MAGIC, RARITY.RARE]);
	// 	c.ilvl = new Comparison(82, OPERATOR.LT);
	// }, (c) => { // Too low ilvl (flasks)
	// 	c.categories(CATEGORY.FLASK);
	// 	c.rarity = new Comparison(RARITY.UNIQUE, OPERATOR.LT);
	// 	c.ilvl = new Comparison(82, OPERATOR.LT);
	// });
}
