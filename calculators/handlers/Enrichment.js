const { APPLICATION_WORTH } = require('../../constants/applicationWorth');

/**
 * A handler for an Enrichment modifier on an item.
 */
class EnrichmentHandler {
    /**
     * Checks if the handler applies to the item
     * @param {object} item The item data
     * @returns {boolean} Whether the handler applies to the item
     */
    applies(item) {
        return Boolean(item.extraAttributes.talisman_enrichment);
    }

    /**
     * Calculates and adds the price of the modifier to the item
     * @param {object} item The item data
     * @param {object} prices A prices object generated from the getPrices function
     */
    calculate(item, prices) {
        const enrichmentPrice = prices['ACCESSORY_ENRICHMENT'] ?? 0;
        if (enrichmentPrice !== 0) {
            const calculationData = {
                id: 'ACCESSORY_ENRICHMENT',
                type: 'ACCESSORY_ENRICHMENT',
                price: enrichmentPrice * APPLICATION_WORTH.enrichment,
                count: 1,
            };
            item.price += calculationData.price;
            item.calculation.push(calculationData);
        }
    }
}

module.exports = EnrichmentHandler;
