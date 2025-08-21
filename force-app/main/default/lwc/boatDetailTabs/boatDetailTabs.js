import { LightningElement,wire } from 'lwc';
import labelPleaseSelectABoat from '@salesforce/label/c.Please_select_a_boat'
import labelDetails from '@salesforce/label/c.Details'
import {getRecord,getFieldValue} from 'lightning/uiRecordApi'
import BOATMC from '@salesforce/messageChannel/boatMessageChannel__c'
import { MessageContext,subscribe,APPLICATION_SCOPE} from 'lightning/messageService';
import BOAT_ID_FIELD from '@salesforce/schema/Boat__c.Id'
import BOAT_NAME_FIELD from '@salesforce/schema/Boat__c.Name'
import labelFullDetails from '@salesforce/label/c.Full_Details'
import labelReviews from '@salesforce/label/c.Reviews'
import labelAddReview from '@salesforce/label/c.Add_Review'
import {NavigationMixin} from 'lightning/navigation'
const BOAT_FIELDS = [BOAT_ID_FIELD, BOAT_NAME_FIELD];
export default class BoatDetailTabs extends NavigationMixin(LightningElement) {
  boatId 
  label ={
    labelPleaseSelectABoat ,
    labelDetails ,
    labelFullDetails ,
    labelReviews ,
    labelAddReview 


  }
  
  subscription = null
  @wire(MessageContext) 
  messageContext
  @wire(getRecord,{recordId : '$boatId', fields :BOAT_FIELDS })
  wiredRecord

  
  get boatName() {   
    console.log("step1"); 
    if(this.wiredRecord.data){
        console.log("step2");
        console.log('wiredRecord : '+JSON.stringify(this.wiredRecord));
        return getFieldValue(this.wiredRecord.data, BOAT_NAME_FIELD);
    }

}

  get detailsTabIconName(){
    if(this.wiredRecord.data){
        return 'utility:anchor'
    }else{
        return ''

    }
 
  }

  subscribeMC() {
    // local boatId must receive the recordId from the message
    this.subscription = subscribe(this.messageContext,BOATMC,(message)=>{
        this.boatId = message.recordId },
        {scope: APPLICATION_SCOPE}
  )
    
  }

  connectedCallback(){
    this.subscribeMC();
  }

  navigateToRecordViewPage(){
    console.log('Inside Navigation Handler')

    this[NavigationMixin.Navigate]({
        type : 'standard__recordPage',
        attributes : {
            recordId : this.boatId,
            objectApiName : 'Boat__c',
            actionName: 'view'
        }

    })


  }

  handleReviewCreated() {
    this.template.querySelector('lightning-tabset').activeTabValue = 'reviews';
    this.template.querySelector('c-boat-reviews').refresh();
}

}