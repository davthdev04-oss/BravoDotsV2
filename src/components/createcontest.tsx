import {useState} from 'react'
import {supabase}  from '../types/supabase/supabase.js'

export default function Ceatecontest(){
const [input, setInput] = useState({
    title: "",
    description:"",
    start_time:"",
    end_time:"",
    image_url:""
})

const [upload, setUpload] = useState<File| null>(null)
const [message, setMessage] = useState("")

function inputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>){
    const {name, value} = e.target
    setInput(prev =>({...prev,[name]:value}))
}

function handleFileChange(e: React.ChangeEvent<HTMLInputElement>){
   const files = e.target.files

if(!files || files.length === 0 ) return 
setUpload(files[0])
}

async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault()

    let imageUrl = ""

    if(upload){
     const fileName = `${Date.now()}-${upload.name}`
     
        const {data: uploadData, error: uploadError} = await supabase.storage
        .from('contest-images')
        .upload(fileName, upload)

        if(uploadError){
            console.error(uploadError)
            return
        }

        const { data: urlData } = supabase.storage
         .from('contest-images')
         .getPublicUrl(uploadData.path)

        imageUrl = urlData.publicUrl
    }

   const {data, error: contestError} = await supabase
   .from('contests')
   .insert([{
    ...input,
    image_url:imageUrl
   }])

   if(contestError){
    console.error(contestError)
    return
   }

   console.log(data)

   if(contestError){
    console.error(contestError)
    return
   }

   setMessage('Contest created successfully!')

   setInput({title: "",
    description:"",
    start_time:"",
    end_time:"",
    image_url:""})

    setUpload(null)
}


return(
    <form onSubmit={handleSubmit}>
    <input placeholder="Title" onChange={inputChange} name="title" value={input.title}/>
    <textarea placeholder="Description" onChange={inputChange} name="description" value={input.description}></textarea>
    <input placeholder="Start date" type="date" onChange={inputChange} name="start_time" value={input.start_time}/>
    <input placeholder="End date" type="date" onChange={inputChange} name="end_time" value={input.end_time}/>
    <input placeholder="Image upload" type="file" onChange={handleFileChange} name="image_url" value={input.image_url}/>
    <button>Start contest</button>
    </form>
)

}