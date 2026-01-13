const catService = {
/** 
* @param {number} limit - number of photos you want to download
*/

async fetchRandomCats(limit = 6){

    try {
        const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=${limit}`);
        if (!response.ok) throw new Error ('API ERROR');
        const data = await response.json();
        return data.map(cat => cat.url).slice(0, limit);
    } catch (error) { 
        console.error("Service Error:" , error);
        throw error;
    }

  }
};