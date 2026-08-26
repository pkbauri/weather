

const api = `https://api.openweathermap.org/data/2.5/weather?q={city name}&appid=f671cfb5a4256a855e7bfea8b896d857`
const inputvalue = document.querySelector(".input")
const description = document.querySelector(".desc")
const temprature= document.querySelector(".temp")
const windspeed = document.querySelector(".spd")

function input(e){
e.preventDefault();
const word = document.querySelector('#inputvalue').value;
console.log(word);
fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${word}&appid=f671cfb5a4256a855e7bfea8b896d857`
).then((res)=>{
  return res.json()
}).then((data)=>{
  console.log(data);
  var des = data.weather[0].description;
  var tem = data.main.temp;
  var wspeed = data.wind.speed;
  //console.log(des , tem , wspeed);
  windspeed.innerHTML="WindSpeed : " + wspeed;
  temprature.innerHTML="Temprature  :"+ Math.floor(tem - 273.15);
  description.innerHTML="Description : " + des;

  
});
}

inputvalue.addEventListener('submit',input)

