public with sharing class BoatDataService {
    //Fetching Boat Types 
    @AuraEnabled(Cacheable=true)
    public static List<BoatType__c> getBoatTypes(){
        return [SELECT Id, Name FROM BoatType__c];
    }

    @AuraEnabled(Cacheable=true)
    public static List<Boat__c> getBoats(String boatTypeId) {
        system.debug('From ape class ::'+ boatTypeId);
        // Validate input to avoid SOQL injection
        if (String.isBlank(boatTypeId)) {
            return [SELECT Id, Boat_Image__c, BoatType__c, Description__c, Geolocation__c, Contact__r.Name, 
            Geolocation__Latitude__s,Length__c,BoatType__r.Name, Geolocation__Longitude__s, Name, Picture__c,Price__c, SystemModstamp FROM Boat__c ] ;// Return an empty list if boatTypeId is blank
        }
    
        // Construct and execute the query
        String query = 
            'SELECT Id, Boat_Image__c, BoatType__c, Description__c, Geolocation__c, Contact__r.Name, ' + 
            'Geolocation__Latitude__s,Length__c,BoatType__r.Name, Geolocation__Longitude__s, Name, Picture__c, ' +
            'Price__c, SystemModstamp ' +
            'FROM Boat__c ' +
            'WHERE BoatType__c = : boatTypeId';
    
        // Execute the query and cast the result to List<Boat__c>
        return  Database.query(query);
    }
    @AuraEnabled
    public static void updateBoatList(object data){
        List<Boat__c> boatsForUpdate = (List<Boat__c>)JSON.deserialize(JSON.serialize(data),List<Boat__c>.class);
        system.debug(boatsForUpdate);
        update boatsForUpdate ;



    }

    @AuraEnabled(Cacheable=true)
    public static List<Boat__c> getBoatsByLocation(Decimal latitude , Decimal longitude , ID boatTypeId){
        Decimal distanceInMiles = 7000;
        return [SELECT Id, Name, Geolocation__Latitude__s, Geolocation__Longitude__s FROM Boat__c WHERE DISTANCE(Geolocation__c,GEOLOCATION(:latitude,:longitude),'mi')<:distanceInMiles AND boatType__c = : boatTypeId ];
        
    }

    @AuraEnabled
    public static List<BoatReview__c> getAllReviews(Id boatId){
        system.debug('BoatID from GET All Reviews :: '+boatId);
        return [SELECT Id,CreatedBy.SmallPhotoUrl,CreatedBy.Name,CreatedBy.CompanyName,CreatedBy.LastModifiedDate, Name, Rating__c, Comment__c, Boat__c,Boat__r.Name  FROM BoatReview__c WHERE Boat__c =: boatId] ;

    }
    @AuraEnabled(Cacheable=true)
    public static List<Boat__c> getSimilarBoats(Id boatId, String similarBy){
        List<Boat__c> similarBoats = new List<Boat__c>();
        Boat__c currentBoat = [SELECT Id,Length__c,Price__c,BoatType__c FROM Boat__c WHERE Id =: boatId];
        if(similarBy == 'Type'){
            similarBoats = [SELECT Id, Name, BoatType__c,BoatType__r.Name,Boat_Image__c,Contact__r.Name,Length__c,Picture__c,Price__c FROM Boat__c WHERE Id !=: boatId AND BoatType__c =: currentBoat.BoatType__c ];
        
        }else if(similarBy == 'Price'){
            similarBoats = [SELECT Id, Name,BoatType__c, BoatType__r.Name,Boat_Image__c,Contact__r.Name,Length__c,Picture__c,Price__c FROM Boat__c WHERE Id !=: boatId AND Price__c = :currentBoat.Price__c];
        }else{
            similarBoats = [SELECT Id,Name,BoatType__c,BoatType__r.Name,Boat_Image__c,Contact__r.Name,Picture__c,Price__c, Length__c FROM Boat__c WHERE Id !=: boatId AND Length__c = : currentBoat.Length__c ];
        }
        return similarBoats;
    }
}