
    //https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/
    /**
     * You get an array of prices:
    [7, 1, 5, 3, 6, 4]
    Each index = day, each value = price.
    👉 You must buy once and sell once, but sell after buy.
    👉 Return the maximum profit possible.
    👉 If no profit possible → return 0.
    👉 Keep track of minPrice seen so far
    👉 For each day’s price:

    Profit = price - minPrice
    Update maxProfit
    * 
    * 
    * 
    */
    function maxProfit(prices) {
    if (!prices || prices.length === 0) return 0;

    let minPrice = prices[0];
    let maxProfit = 0;

    for (let i = 1; i < prices.length; i++) {
        const price = prices[i];

        // Update minPrice if current price is lower
        if (price < minPrice) {
        minPrice = price;
        } else {
        // compute profit if we sell today
        const profit = price - minPrice;
        if (profit > maxProfit) {
            maxProfit = profit;
        }
        }
    }

    return maxProfit;
    }
