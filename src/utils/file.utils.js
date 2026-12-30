import fs from "fs/promises"
import path from "path"
import {HOME_DIR, CONFIG_DIR} from "./constant.js"
import axios from "axios"

/**
 * Return the content of the settings file (create file if it doesn't exist)
 */
export async function getSettingFile() {
    // Ensure the config dir exist
    try {
        await fs.access(CONFIG_DIR)
    } catch (error) {
        await fs.mkdir(CONFIG_DIR, {recursive : true}) 

        // a/b/c/.beta
        // build a if not exist, build b .... so on till .beta
        // config dir -- ..../.beta
    }


    const settingsFilePath = path.join(CONFIG_DIR, "settings.json")

    try {
        await fs.access(settingsFilePath)
        const content = await fs.readFile(settingsFilePath, "utf-8")
        return JSON.parse(content)
    } catch (error) {
        await fs.writeFile(settingsFilePath, JSON.stringify({}))
        return {}
    }

}


/**
 * Save apiKey
 */
export async function saveApiKey(apiKey){
    const settingsFilePath = path.join(CONFIG_DIR,  "settings.json")

    const settingsContent = await getSettingFile()

    await fs.writeFile(settingsFilePath, JSON.stringify({
        ...settingsContent,
        apiKey
    }))
}


export async function getApiKey() {
    const settings = await getSettingFile()
    const apiKey = settings.apiKey || null
    if(!apiKey){
        // throw new Error("API key not found") // or below method

        return {
            error : "API key not found in settings file"
        }
    }

    try {

        const response = await axios.get("https://api.groq.com/openai/v1/models", {
            headers : {
                "Authorization" : `Bearer ${apiKey}`
            }
        })

        console.log("API_Key Accepted !!!")
    
        return {
            apiKey
        }


    } catch (error) {
        if(error.response && error.response.status === 401){
            return {
                error : "Invalid API key"
            }
        }
        if(error.response && error.response.status === 403){
            return {
                error : "Forbidden: You do not have access to this resource"
            }
        }
    }
}