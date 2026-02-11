import {generateTrackingNumber} from "./TrackingNumberGenerator.js";

const providers = [
    "UPS",
    "USPS",
    "FedEx",
    "Royal Mail",
    "Canada Post",
    "LaserShip",
    "Amazon Logistics",
    "DHL",
    "OnTrac"
]

for(let i = 0; i < providers.length; i++) {
    console.log(`${providers[i]}: ${generateTrackingNumber(providers[i])}`)
}


