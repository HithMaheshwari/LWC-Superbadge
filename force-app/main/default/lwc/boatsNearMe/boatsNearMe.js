import { LightningElement, wire , api } from 'lwc';
import {ShowToastEvent} from 'lightning/platformShowToastEvent'
import getBoatsByLocation from '@salesforce/apex/BoatDataService.getBoatsByLocation'
// import Latitude from '@salesforce/schema/Asset.Latitude';
const LABEL_YOU_ARE_HERE = 'You are here!';
const ICON_STANDARD_USER = 'standard:user';
const ERROR_TITLE = 'Error loading Boats Near Me';
const ERROR_VARIANT = 'error';
export default class BoatsNearMe extends LightningElement {
    @api boatTypeId 
    mapMarkers = [];
    isLoading = true ;
    isRendered
    latitude = 0 ;
    longitude = 0 ;
    @wire(getBoatsByLocation,{latitude : '$latitude' ,longitude :'$longitude', boatTypeId : '$boatTypeId'})
    wiredBoatsJSON({error,data}){
        if(data){
            this.createMapMarkers(data);

        }else if (error) {
        const toast = new ShowToastEvent({
            title: ERROR_TITLE,
            message: error.message,
            variant: ERROR_VARIANT,
        });
        this.dispatchEvent(toast);
    }
    this.isLoading = false;
}
    
renderedCallback() {
    if (!this.isRendered) {
        this.getLocationFromBrowser();
    }
    this.isRendered = true;
}
getLocationFromBrowser(){
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition((position)=>{
                console.log('Position :',position)
                this.latitude = position.coords.latitude
                this.longitude =  position.coords.longitude
            });

        }
    }
    createMapMarkers(boatData) {
        const newMarkers = boatData.map(eachElement=>({
            title : eachElement.Name,
            location : {
                Latitude : eachElement.Geolocation__Latitude__s,
                Longitude : eachElement.Geolocation__Longitude__s 
        

            }
        }))
        newMarkers.unshift({
            title : LABEL_YOU_ARE_HERE,
            icon :  ICON_STANDARD_USER,
            location : {
            Latitude : this.latitude ,
            Longitude : this.longitude
        }
  
    })  
    this.mapMarkers = newMarkers

        
      }
      
}   