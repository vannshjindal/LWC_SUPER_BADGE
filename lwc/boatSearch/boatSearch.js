import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class BoatSearch extends NavigationMixin(LightningElement) {
    isLoading = false;

    // Called when boatSearchResults starts loading
    handleLoading() {
        this.isLoading = true;
    }

    // Called when boatSearchResults finishes loading
    handleDoneLoading() {
        this.isLoading = false;
    }

    // Fired when the boatSearchForm emits search event
    searchBoats(event) {
        const boatTypeId = event.detail.boatTypeId;
        // Pass boatTypeId to the results component
        this.template.querySelector('c-boat-search-results').searchBoats(boatTypeId);
        // Do NOT call handleDoneLoading() here; wait for doneloading event
    }

    // Open the standard New Boat record page
    createNewBoat() {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Boat__c',
                actionName: 'new'
            }
        });        
    }
}
