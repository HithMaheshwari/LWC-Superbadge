import { LightningElement , wire} from 'lwc';
import getBoatTypes from '@salesforce/apex/BoatDataService.getBoatTypes'
export default class BoatSearchForm extends LightningElement {
     //Defining Property 
     searchOptions ;
     selectedBoatTypeId = ''
     error = undefined;

     @wire(getBoatTypes)
     response({data,error}){
         if(data){
            this.searchOptions = data.map(element=>({
                label: element.Name , value: element.Id
            }))
        this.searchOptions.unshift({ label: 'All Types', value: '' });
         }else if (error){
            this.searchOptions = undefined;
            this.error = error;
         }
     }
 
     handleSearchOptionChange(event){
        this.selectedBoatTypeId =  event.detail.value
        console.log('Inside boatSearch form' ,)
        const searchEvent = new CustomEvent('search',{
           detail : {boatTypeId : this.selectedBoatTypeId} // changes in this 
        })
        this.dispatchEvent(searchEvent)
  
     }

    
 

}