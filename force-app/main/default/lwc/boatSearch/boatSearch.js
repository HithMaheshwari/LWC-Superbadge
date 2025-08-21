import { LightningElement,wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class BoatSearch extends NavigationMixin ( LightningElement) {
    isLoading = false;
    selectedBoatTypeId = ' ';
    // Handles loading event
    handleLoading() { 
        isLoading = true ;
    }
    
    // Handles done loading event
    handleDoneLoading() {
        isLoading = false ;
     }
    
    // Handles search boat event
    // This custom event comes from the form
    searchBoats(event) { 
        this.selectedBoatTypeId = event.detail.boatTypeId;
        console.log('Boat Search Id ::',this.selectedBoatTypeId)
        console.log('Event from boat Search ',event.detail)
        const boatSearchComponent = this.template.querySelector('c-boat-search-results');
        if(boatSearchComponent){
            boatSearchComponent.searchBoats(event.detail.boatTypeId);
        }
    
    }
    createNewBoat(){
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Boat__c',
                actionName: 'new'
            }
            
        })

    }

}