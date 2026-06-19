import { Client, ID, TablesDB } from "appwrite"
import config from "../config/config"

class Users{
    client = new Client()
    tablesDB

    constructor(){
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectID)
        this.tablesDB = new TablesDB(this.client)
    }

    async addUser(userId, username, email, phone){
        return this.tablesDB.createRow(
            config.appwriteDatabaseID, 
            config.appwriteUsersTableID, 
            userId, 
            {
                username, 
                email, 
                phone: Number(phone)
            }
        )
    }

    async getUser(userId){
        return this.tablesDB.getRow(
            config.appwriteDatabaseID, 
            config.appwriteUsersTableID, 
            userId
        )
    }
}

const usersDB = new Users()
export default usersDB