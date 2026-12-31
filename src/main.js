import { getSettingFile , saveApiKey, getApiKey} from "./utils/file.utils.js";
import rl from "./utils/readline.js";

async function main(){
    const settings = await getSettingFile()
    
    if (!settings.apiKey) {
        const apiKey = await rl.question("Please provide the apiKey here > ")
        
        console.log(`saving api key ...`)
        await saveApiKey(apiKey)
        console.log(`API key saved !`)
    }

    const response = await getApiKey()

    if(response.error){
        console.log(`Invalid API Key .. `)
        const apiKey = await rl.question("Please enter your API key: ")
        await saveApiKey(apiKey)
        return main()
    }

    // const apiKey = response.apiKey
    // console.log("API Key is : ",apiKey)

    rl.close()
}

export default main