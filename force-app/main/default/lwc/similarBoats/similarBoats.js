// imports
// import getSimilarBoats
import {LightningElement , wire, api } from 'lwc'
import getSimilarBoats from '@salesforce/apex/BoatDataService.getSimilarBoats';
import {NavigationMixin} from 'lightning/navigation'
const BOAT_OBJECT = 'Boat__c'
export default class SimilarBoats extends NavigationMixin(LightningElement) {
    // Private
    relatedBoats;
    boatId;
    error;
    @api
    get recordId() {
        // returns the boatId
        return this.boatId;
      }
    set recordId(value) {
        this.boatId = value ;
 
      }
    
    // public
    @api similarBy;
    
    // Wire custom Apex call, using the import named get    SimilarBoats
    // Populates the relatedBoats list
    @wire(getSimilarBoats,{boatId : '$boatId',similarBy : '$similarBy'})
    similarBoats({ error, data }) {
        if(data){
            console.log('Similar Boats Data ::',data)
            this.relatedBoats = data ;
        }else if (error){
            console.log(error);
        }
     }
    get getTitle() {
      return 'Similar boats by ' + this.similarBy;
    }
    get noBoats() {
      return !(this.relatedBoats && this.relatedBoats.length > 0);
    }
    
    // Navigate to record page
    openBoatDetailPage(event) {
        this[NavigationMixin.Navigate]({
            type : 'standard__recordPage',
            attributes : {
                recordId : event.detail.boatId,
                objectApiName : BOAT_OBJECT,
                actionName: 'view'
            }
        });


     }
  }
  