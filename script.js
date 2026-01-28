const button = document.querySelector('#searchBtn');
const result = document.querySelector('#results');
const url ='http://universities.hipolabs.com/search?country='

button.addEventListener('click',async ()=>{
    
    await searchCollege();
})

async function searchCollege(){
    try{
        const countryName = document.querySelector('#countryInput').value;
        const response = await axios.get(url+countryName);
        const resultArray = response.data;//ARRAY
        showCollegeName(resultArray);
    }
    catch(err){
        return 'Something went wrong'
    }
}
function showCollegeName(list){
    result.textContent='';

    if(list.length===0){
        result.textContent='No colleges found';
        return;
    }
    list.forEach(college => {
        const card = document.createElement('div');
        card.className='bg-white/20 border border-white/30 rounded-xl p-4 text-white';

        card.innerHTML=`<h2>${college.name}</h2>`
        result.appendChild(card);
    });

}