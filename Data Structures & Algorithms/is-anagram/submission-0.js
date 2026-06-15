class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }

        const firstStrArr = s.split("").sort();
        const secondStrArr = t.split("").sort();
       
        if( firstStrArr.join("") != secondStrArr.join("") ) {
            return false
        } 

        if( firstStrArr.join("") === secondStrArr.join("") ) {
            return true
        }     


        console.log({firstStrArr, secondStrArr});





    }
}
