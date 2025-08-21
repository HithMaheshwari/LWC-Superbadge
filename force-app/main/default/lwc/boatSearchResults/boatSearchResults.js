    import { LightningElement, api ,wire} from 'lwc';
    import getBoats from '@salesforce/apex/BoatDataService.getBoats'
    import updateBoatList from '@salesforce/apex/BoatDataService.updateBoatList'
    import {ShowToastEvent} from 'lightning/platformShowToastEvent';
    import { refreshApex } from '@salesforce/apex';
    import BOATMC from '@salesforce/messageChannel/boatMessageChannel__c'
    import {subscribe,publish,MessageContext} from 'lightning/messageService';
    const SUCCESS_TITLE = 'Success';
    const MESSAGE_SHIP_IT = 'Ship it!';
    const SUCCESS_VARIANT = 'success';
    const ERROR_TITLE = 'Error';
    const ERROR_VARIANT = 'error'; 
    export default class BoatSearchResults extends LightningElement {
        selectedBoatId ;
        boatTypeId = ''
        boats ;
        isLoading = false ;
        draftValues = [];
        columns = [
            {label : 'Name',fieldName :'Name',editable: true},
            {label : 'length',fieldName : 'Length__c', editable: true},
            {label : 'Price', fieldName : 'Price__c',editable: true},
            {label :'Description',fieldName : 'Description__c',editable: true }
        ];
        @wire(MessageContext)
        messageContext;

        @wire(getBoats,{boatTypeId : '$boatTypeId'})
        wiredBoats({data,error}){
            if(data){
                this.boats = data
            }else if(error){
                console.log(error);
            }
        }
        
        @api searchBoats(boatTypeId){
            this.isLoading = true;
            this.notifyLoading(this.isLoading);
            this.boatTypeId = boatTypeId
            console.log("BoatTypeId Changes :: ", this.boatTypeId)
  
        }

        // @wire(getBoats,{boatTypeId : '$boatTypeId'})
        // wiredBoats(result){
        //     this.wiredResult = result
        //     if(result.data){
        //         this.boatData = result.data
        //         console.log('Mt Boat Data',this.boatData)
        //     }else if (result.error){
        //         console.log(result.error)
        //     }
        // }
        @api
        async refresh() {
            this.isLoading = true;
            this.notifyLoading(this.isLoading);      
            await refreshApex(this.boats);
            this.isLoading = false;
            this.notifyLoading(this.isLoading);
        }

        updateSelectedTile(event){
            console.log("Changes Boat ID :: ",event.detail.boatId)
            this.selectedBoatId = event.detail.boatId
            this.sendMessageService( this.selectedBoatId);
        }
        sendMessageService(boatId) { 
            // explicitly pass boatId to the parameter recordId
            publish(this.messageContext,BOATMC,{recordId : boatId})
          }
        handleSave(data){
            const dataToBeUpdated = data.detail.draftValues
            updateBoatList({data:dataToBeUpdated}).then((result)=>{
                this.dispatchEvent(new ShowToastEvent({
                    title : SUCCESS_TITLE,
                    message : MESSAGE_SHIP_IT,
                    variant : SUCCESS_VARIANT
                }))
                this.draftValues = [];
                return this.refresh()

            }).catch(error=>{
                this.dispatchEvent(new ShowToastEvent({
                    title : ERROR_TITLE,
                     message : error.message,
                     variant : ERROR_VARIANT
                }))

            }).finally(()=>{

            });
        }
        // handleSave(event) {
        //     // notify loading
        //     const updatedFields = event.detail.draftValues;
        //     // Update the records via Apex
        //     updateBoatList({data: updatedFields})
        //     .then(result => {
        //         const toast = new ShowToastEvent({
        //             title: SUCCESS_TITLE,
        //             message: MESSAGE_SHIP_IT,
        //             variant: SUCCESS_VARIANT,
        //         });
        //         this.dispatchEvent(toast);
        //         this.draftValues = [];
        //         return this.refresh();
        //     })
        //     .catch(error => {
        //         const toast = new ShowToastEvent({
        //             title: ERROR_TITLE,
        //             message: error.message,
        //             variant: ERROR_VARIANT,
        //         });
        //         this.dispatchEvent(toast);
        //     })
        //     .finally(() => {
                
        //     });
        // }
        notifyLoading(isLoading){
            if(isLoading){
                this.dispatchEvent(new CustomEvent('Loading'))
            } else {
                this.dispatchEvent(new CustomEvent('Done Loading'))
            }
        }

        showToast(title, message, variant) {
            const toastEvent = new ShowToastEvent({
                title: title,
                message: message,
                variant: variant,
            });
            this.dispatchEvent(toastEvent);
        }
    }