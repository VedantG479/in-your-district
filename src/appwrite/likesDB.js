import { Client, ID, Query, TablesDB } from "appwrite";
import config from "../config/config";

class Likes{
    client = new Client()
    tablesDB

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.tablesDB = new TablesDB(this.client)
    }

    async checkLikedOuting(userId, outingId){
        return this.tablesDB.listRows(
            config.appwriteDatabaseID, 
            config.appwriteLikesTableID, 
            [
                Query.equal('outingId', outingId), 
                Query.equal('userId', userId)
            ]
        )
    }

    async likeOuting(userId, outingId){
        try{
            const likeRecord = await this.checkLikedOuting(userId, outingId)
            if(likeRecord.total > 0)    throw new Response('already liked outing: ', {status: 404})

            await this.tablesDB.createRow(
                config.appwriteDatabaseID, 
                config.appwriteLikesTableID, 
                ID.unique(),
                {
                    userId, 
                    outingId
                }
            )
        }   
        catch(error){
            throw error
        }
    }

    async unLikeOuting(userId, outingId){
        try{
            const likeRecord = await this.checkLikedOuting(userId, outingId)
            if(likeRecord.total == 0)    throw new Response('already unliked outing: ', {status: 404})

            await this.tablesDB.deleteRow(
                config.appwriteDatabaseID, 
                config.appwriteLikesTableID, 
                likeRecord.rows[0].$id
            )
        }   
        catch(error){
            throw error
        }
    }
}