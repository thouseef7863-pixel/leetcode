/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function(nums) {
    const sort = [...new Set(nums)].sort((a, b) => b - a);

    if(sort.length >=3){
        return sort[2]
    }
    
    return  sort[0]
    
};