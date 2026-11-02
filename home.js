const predict_button=document.getElementById('predict_button')
const cancel_button=document.getElementById('cancel_button')
const message_result=document.getElementById('result')


async function handleInput(event) {
    event.preventDefault();
    // obtain values
    let area=document.getElementById('area').value;
    let bedrooms=document.getElementById('bedrooms').value;
    let bathrooms=document.getElementById('bathrooms').value;
    let floors=document.getElementById('floors').value;
    let age=document.getElementById('age').value;
    let distance=document.getElementById('distance').value;
    let garage=document.getElementById('garage').value;
    let parking=document.getElementById('parking').value;
    let garden=document.getElementById('garden').value;
    let security=document.getElementById('security').value;
    let school=document.getElementById('school').value;
    let hospital=document.getElementById('hospital').value;
    let shopping=document.getElementById('shopping').value;
    let crime=document.getElementById('crime').value;
    let transport=document.getElementById('transport').value;
    let population=document.getElementById('population').value;
    let location=document.getElementById('location').value;
    let income=document.getElementById('income').value;
    if (area.trim()==="" || age.trim()=="" || bedrooms.trim()=="" || bathrooms.trim()==""
        || floors.trim()=="" || distance.trim()=="" || garage.trim()=="" ||
        parking.trim()=="" || garden.trim()=="" || security.trim()=="" || school.trim()=="" ||
        hospital.trim()=="" || shopping.trim()=="" || crime.trim()=="" ||
        transport.trim()=="" || population.trim()==""){
        message_result.textContent="Error: Fill all fields, then proceed";
        message_result.style.color="red";
        message_result.style.fontSize='20px';
        return;
    }
    else{
        // create json body
        const body_json={
        "area":area,
        "bedrooms":bedrooms,
        "bathrooms":bathrooms,
        "floors":floors,
        "age":age,
        "distance":distance,
        "garage":garage,
        "parking":parking,
        "garden":garden,
        "security":security,
        "school":school,
        "hospital":hospital,
        "shopping":shopping,
        "crime":crime,
        "transport":transport,
        "population":population,
        "location":location,
        "income":income

    };
    let response=await fetch('/submit_json',{
        method:'POST',
        headers:{
            "Content-Type":'application/json'
        },
        body:JSON.stringify(body_json)
    });

    const data=await response.json();
    message_result.textContent="PRICE: "+data.result+" TSH";
    message_result.style.color=data.color;
    message_result.style.fontWeight=data.fontweight;
    message_result.style.fontSize=data.fontsize;
   };
}
    
predict_button.addEventListener('click',handleInput);

cancel_button.addEventListener('click',async function(){
    fetch('/')
});