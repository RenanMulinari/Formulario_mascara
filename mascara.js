//cep
function func_cep(){
    let cep = document.querySelector("#cep_campo").value
    if(cep[2]!="."){
        if(cep[2]!=undefined){
            document.querySelector("#cep_campo").value= cep.slice(0,2)+"."+cep[2]
        }
    }
    if(cep[6]!="-"){
        if(cep[6]!=undefined){
            document.querySelector("#cep_campo").value= cep.slice(0,6)+"-"+cep[6]
        }
    }
}
//cpf
function func_cpf(){
    let cpf = document.querySelector("#cpf_campo").value
    console.log(cpf)
    if(cpf[3]!="."){
        if(cpf[3] !=undefined){
            document.querySelector("#cpf_campo").value= cpf.slice(0,3)+"."+cpf[3]
        }
    }
    if(cpf[7]!="."){
        if(cpf[7] !=undefined){
            document.querySelector("#cpf_campo").value= cpf.slice(0,7)+"."+cpf[7]
        }
    }
    if(cpf[11]!="-"){
        if(cpf[11] !=undefined){
            document.querySelector("#cpf_campo").value= cpf.slice(0,11)+"-"+cpf[11]
        }
    }
    console.log("func rodando")
}
//telefone
function func_tel(){
    let tel = document.querySelector("#tel_campo").value
    console.log(tel)
    if(tel[0]!="("){
        if(tel[0] !=undefined){
            document.querySelector("#tel_campo").value= "("+tel[0]
        }
    }
    if(tel[3]!=")"){
        if(tel[3] !=undefined){
            document.querySelector("#tel_campo").value= tel.slice(0,3)+")"+tel[3]
        }
    }
    if(tel[4]!=" "){
        if(tel[4] !=undefined){
            document.querySelector("#tel_campo").value= tel.slice(0,4)+" "+tel[4]
        }
    }
    if(tel[6]!=" "){
        if(tel[6] !=undefined){
            document.querySelector("#tel_campo").value= tel.slice(0,6)+" "+tel[6]
        }
    }
    if(tel[11]!="-"){
        if(tel[11] !=undefined){
            document.querySelector("#tel_campo").value= tel.slice(0,11)+"-"+tel[11]
        }
    }
    console.log("func rodando")
}
//cnpj
function func_cnpj(){
    let cnpj = document.querySelector("#cnpj_campo").value
    console.log(cnpj)
    if(cnpj[2]!="."){
        if(cnpj[2] !=undefined){
            document.querySelector("#cnpj_campo").value= cnpj.slice(0,2)+"."+cnpj[2]
        }
    }
    if(cnpj[6]!="."){
        if(cnpj[6] !=undefined){
            document.querySelector("#cnpj_campo").value= cnpj.slice(0,6)+"."+cnpj[6]
        }
    }
    if(cnpj[10]!="/"){
        if(cnpj[10] !=undefined){
            document.querySelector("#cnpj_campo").value= cnpj.slice(0,10)+"/"+cnpj[10]
        }
    }
    if(cnpj[15]!="-"){
        if(cnpj[15] !=undefined){
            document.querySelector("#cnpj_campo").value= cnpj.slice(0,15)+"-"+cnpj[15]
        }
    }
}
//código
function func_cod(){
    let cod = document.querySelector("#cod_campo").value
    console.log(cod)
    if(cod[2]!="_"){
        if(cod[2] !=undefined){
            document.querySelector("#cod_campo").value= cod.slice(0,2)+"_"+cod[2]
        }
    }
    if(cod[5]!="/"){
        if(cod[5] !=undefined){
            document.querySelector("#cod_campo").value= cod.slice(0,5)+"//"+cod[5]
        }
    }

    if(cod[10]!="-"){
        if(cod[10] !=undefined){
            document.querySelector("#cod_campo").value= cod.slice(0,10)+"-"+cod[10]
        }
    }
    if(cod[14]!="."){
        if(cod[14] !=undefined){
            document.querySelector("#cod_campo").value= cod.slice(0,14)+"."+cod[14]
        }
    }
    if(cod[15]!="9"){
        if(cod[15] !=undefined){
            document.querySelector("#cod_campo").value= cod.slice(0,15)+"9"+cod[15]
        }
    }
    if(cod[16]!="."){
        if(cod[15] !=undefined){
            document.querySelector("#cod_campo").value= cod.slice(0,16)+"."+cod[16]
        }
    }

}