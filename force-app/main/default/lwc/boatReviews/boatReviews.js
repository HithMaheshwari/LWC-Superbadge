import { LightningElement, api } from 'lwc';
import getAllReviews from '@salesforce/apex/BoatDataService.getAllReviews'
import { NavigationMixin } from 'lightning/navigation'

export default class BoatReviews extends NavigationMixin(LightningElement) {
    boatId
    boatReviews
    error
    isLoading
    @api
    get recordId() {
        return this.boatId
    }
    set recordId(value) {
        this.boatId = value
        this.getReviews()
    }
    get reviewsToShow() {
        return this.boatReviews !== undefined && this.boatReviews !== null && this.boatReviews.length > 0
    }
    getReviews() {
        if (this.boatId) {
            this.isLoading = true;
            getAllReviews({ boatId: this.boatId }).then(result => {
                this.boatReviews = result;
                this.error = undefined ;
            }).catch(error => {
                this.error = error
            }).finally(() => {
                this.isLoading = false;

            });
        } else {
            return;

        }
    }
    @api refresh() {
        this.getReviews()
    }
    navigateToRecord(event) {
        event.prevatDefault()
        event.stopPropagation()
        let recordId = event.target.dataset.recordId
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: recordId,
                objectApiName: 'User',
                actionName: 'view'


            }
        });

    }
}