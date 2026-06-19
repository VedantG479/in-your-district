import { Client, ID, Query, TablesDB } from "appwrite"
import config from "../config/config"

class Outing{
    client = new Client()
    tablesDB

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.tablesDB = new TablesDB(this.client)
    }

    async addOuting(place, creatorId, images){
        return this.tablesDB.createRow(
            config.appwriteDatabaseID, 
            config.appwriteOutingsTableID, 
            ID.unique(), 
            {
                place, 
                creatorId, 
                images
            }
        )
    }

    async deleteOuting(outingId){
        return this.tablesDB.deleteRow(
            config.appwriteDatabaseID, 
            config.appwriteOutingsTableID, 
            outingId
        )
    }

    async updateLikeCount(outingId, newCount){
        return this.tablesDB.updateRow(
            config.appwriteDatabaseID, 
            config.appwriteOutingsTableID, 
            outingId, 
            {
                "likeCount": newCount
            }
        )
    }

    async getMyOutings(userId){
        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        ).toISOString();

        return this.tablesDB.listRows(
            config.appwriteDatabaseID, 
            config.appwriteOutingsTableID, 
            [
                Query.equal('creatorId', userId), 
                Query.createdAfter(twentyFourHoursAgo), 
                Query.orderAsc('$createdAt')
            ]
        )
    }

    async getActiveOutings(userIds){
        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        ).toISOString();

        return this.tablesDB.listRows(
            config.appwriteDatabaseID, 
            config.appwriteOutingsTableID, 
            [
                Query.contains('creatorId', userIds),
                Query.createdAfter(twentyFourHoursAgo),
                Query.orderAsc('$id'), 
                Query.orderAsc('$createdAt')
            ]
        )
    }

    async getPublicOutings(coordinates){
        
    }
}

const outingDB = new Outing()
export default outingDB