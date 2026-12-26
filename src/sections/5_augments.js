import { CATEGORY } from "../conditions/category.js";
import { Comparison } from "../conditions/comparison.js";
import { NameManager } from "../conditions/nameManager.js";
import { PAIR_AUGMENT } from "../constants.js";
import { EffectSet } from "../effects/effectSet.js";

export function sectionAugments(filter) {
	filter.header(5, "AUGMENTS");

	runes(filter);
	other(filter);

	base(filter);
}

function runes(filter) {
	filter.comment("Lesser runes");
	filter.priceBlocks((c, e, min, max, effect) => {
		c.categories(CATEGORY.AUGMENT);
		c.names = new Comparison(NameManager.getRunes1(min, max));

		effect(PAIR_AUGMENT, EffectSet.INDEX_WISDOM);
	});

	filter.comment("Normal runes");
	filter.priceBlocks((c, e, min, max, effect) => {
		c.categories(CATEGORY.AUGMENT);
		c.names = new Comparison(NameManager.getRunes2(min, max));

		effect(PAIR_AUGMENT, EffectSet.INDEX_AUGMENT);
	});

	filter.comment("Greater runes");
	filter.priceBlocks((c, e, min, max, effect) => {
		c.categories(CATEGORY.AUGMENT);
		c.names = new Comparison(NameManager.getRunes3(min, max));

		effect(PAIR_AUGMENT, EffectSet.INDEX_EXALT);
	});

	filter.comment("Special runes");
	filter.priceBlocks((c, e, min, max, effect) => {
		c.categories(CATEGORY.AUGMENT);
		c.names = new Comparison(NameManager.getRunes4(min, max));

		effect(PAIR_AUGMENT, EffectSet.INDEX_CHANCE);
	});
}

function other(filter) {
	filter.comment("Other augments - soul cores, idols");
	filter.priceBlocks((c, e, min, max, effect) => {
		c.categories(CATEGORY.AUGMENT);
		c.names = new Comparison(NameManager.getAugments(min, max));

		effect(PAIR_AUGMENT);
	});
}

function base(filter) {
	filter.comment("Base augment style");
	filter.block((c, e) => {
		c.categories(CATEGORY.AUGMENT);

		e.colourExalt(PAIR_AUGMENT, true).sizeExalt();
		let [augmentColour, _augmentPreset] = PAIR_AUGMENT;
		e.outlineColour = augmentColour;
	});
}
