const needle =
document.getElementById("needle");

const degreesText =
document.getElementById("degrees");

const locationText =
document.getElementById("location");

/*
Kaaba Coordinates
*/

const KAABA_LAT =
21.4225;

const KAABA_LON =
39.8262;

navigator.geolocation.getCurrentPosition(

position => {

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

locationText.innerText =
`Latitude: ${lat.toFixed(4)} | Longitude: ${lon.toFixed(4)}`;

calculateQibla(lat,lon);

},

error => {

degreesText.innerText =
"Location access denied.";

}

);

function calculateQibla(lat,lon){

const latRad =
toRadians(lat);

const lonRad =
toRadians(lon);

const kaabaLatRad =
toRadians(KAABA_LAT);

const kaabaLonRad =
toRadians(KAABA_LON);

const qibla =
Math.atan2(

Math.sin(kaabaLonRad - lonRad),

Math.cos(latRad) *
Math.tan(kaabaLatRad)

-

Math.sin(latRad) *
Math.cos(kaabaLonRad - lonRad)

);

let degrees =
(toDegrees(qibla)+360)%360;

degreesText.innerHTML =
`${degrees.toFixed(1)}°`;

needle.style.transform =
`translate(-50%,-100%) rotate(${degrees}deg)`;

}

function toRadians(deg){

return deg * Math.PI / 180;

}

function toDegrees(rad){

return rad * 180 / Math.PI;

}

/*
Device Compass Support
*/

if(window.DeviceOrientationEvent){

window.addEventListener(
"deviceorientation",
event => {

const heading =
event.alpha;

if(heading !== null){

needle.style.transform =
`translate(-50%,-100%) rotate(${heading}deg)`;

}

}
);

}