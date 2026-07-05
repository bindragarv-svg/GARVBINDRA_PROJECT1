let url = "https://dummyjson.com/products?limit=500"

fetch(url)  // It is promise and to be handled by then and catch
.then((solution)=>{
    let data = solution.json() // It is also promise and handled by then and catch
    return data
})
.then((data)=>{
    // console.log(data)
    data['products'].map((data)=>{
        // console.log("data",data,typeof data)
        let h1 = document.createElement("h1")
        let divc = document.createElement("div")
        let img = document.createElement("img")
        let p = document.createElement("p")
        let button = document.createElement("button")
        let h = document.createElement('h2')
        let price = document.createElement('h3')
        let main = document.querySelector('main')
        let div2 = document.createElement('div')

        
        price.innerText = `Rs. ${Math.ceil(data['price'] *95)}/-`
        button.innerText ="Add to Cart"
        h1.innerText = data['title']
        p.innerText = data['description']
        h.innerText = data['category']

        img.setAttribute("src" ,data['images'][0])
        img.style.height = "150px";
        img.style.width ="100px";
        img.style.backgroundColor ="white";
        img.style.border = "4px solid black";
        img.style.borderRadius = "10%";

        h1.style.marginLeft =  "10px"
        h1.style.textDecoration = "underline black"
        p.style.marginLeft ="10px";
        divc.style.height = "550px";
        divc.style.width = "300px";
        divc.className = "stylediv";

        div2.className ="container"

        button.style.height = "20px";
        button.style.backgroundColor = "burlywood"

        main.append(divc)
        divc.append(h1 )
        divc.append(img)
        divc.append(p ,h)
        divc.append(div2)
        div2.append(price,button)
        
        divc.addEventListener("click",()=>{
            console.log(data,data.id)
            window.open(`details.html?id=${data['id']}`,"_blank")           
        })   
    })
})
.catch((error)=>{
    console.log("ERROR!",error)
})
