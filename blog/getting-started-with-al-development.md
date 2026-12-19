---
layout: post
title: "Getting Started with AL development"
date: 2023-09-23
read_time: "3 min read"
original_url: "https://techwithdas.blogspot.com/2023/09/getting-started-with-al-development.html"
---

First things first to get started with Microsoft Business Central extension development you need VS Code, VS code is a code editor which is used for developing web applications, cloud applications etc.

You can download VS code from here [VS CODE](https://code.visualstudio.com/).

![](https://blogger.googleusercontent.com/img/a/AVvXsEhRmFY4Ec2NRwSdFWxQDT3Qw1FiD0Iywpdaahj6Puxve_pMglsXXIRtpibLW0GaxVm91uYj77mjDPeQhMFWevllQ0nds4S_3KYo2Y3E-BzYXfZ2it_f-ATxnhVrGOrsYli7rHy8c0iI55VjHALgUqw-O5aDsy62uQ-nKy-pTIdRxFiW4ATIQyCHwrfXDkKN=w612-h266)

After downloading the VS Code you can see the following interface of VS code

![](https://blogger.googleusercontent.com/img/a/AVvXsEiSuJmR1Rm21JawSW_XM9UWEqXtEIrxTLGmhuWT6ycuMqg91saHHwaHPZLQPpMdeIhlXHLXnG2TLA5_YYvEj9xqq5JVdlZTVLYuNabeBKqZm7F1RbdX1PL4osuUaFm7RSmpRmPWYTP_iCMvEK10O-8mLD7vP8jaPie28ewjmocWzHnm_Z2ofUKsYrLMi7iD=w616-h327)

Go to extensions and download AL Language extension by Microsoft

![](https://blogger.googleusercontent.com/img/a/AVvXsEioqmRKPG2lM6Kdh6-hPM6K3LGf6AEvmzxY4JTG4DY5e52DduHwmUz-X2vtwKT4RJWmQ4pkPsOQKS-cFOAzW4S6kv3S6HL8srWcjKVdlHjUtYOnxeCcsE3bFd3UEN8rbqSKF9gqNu_Wkj8IcuEJdE-7REMKm3h4tGvtO8HtQr5KmqFpnSKRL2kEhc0lz3JC=w617-h328)

![](https://blogger.googleusercontent.com/img/a/AVvXsEjR7MgQu4EbLzBBY3nYyRmET3TCCImyOLPeZNyAkHwlHlKyZjhC6N9omfr3PE4z5xKPaJyRC79lrLa63h5EVvmBkO5bIFrj_NRwitTa3yRDFmsNZ0ftNIxa44g1f6-lPeT2U75bYV4zG0_wOX_N0trh8PFKPOS9d9me50bRh_-DP26Pt1Ez1zBOtc5dTwhs=w635-h176)

Now you are set to get started,

You can develop extensions/apps to business central in multiple ways, but most developers prefer to use BC containers for developing the apps.

In order to use containers first we need to have the docker engine service running in our computer. If you install Docker desktop, docker engine will be installed automatically, if you don't want to install docker desktop for some reasons you can with installing chocolatey, and by using chocolatey you can install docker engine.

To install docker engine follow the steps below

1. First install chocolatey by clicking on the following link [Install chocolatey](https://chocolatey.org/install)

2. After successfully installing Chocolatey we can now execute the command for installing docker engine, you can use the following command to install docker engine

choco install docker-engine -y

3. After installing docker-engine you can go to services in your computer and start docker-engine

To get started with creating BC Container you can read the article [BC Container](https://community.dynamics.com/blogs/post/?postid=34d79023-b847-41bb-b805-f4bc207f3065).

If you already have a Powershell script, you can run that script by giving the user name, password, license file etc, these credentials will be used when you are publishing apps to the BC server.

After successfully creating docker container for Business Central, you can open VS Code and start with development, if you are not using Docker desktop you can download docker extension in VS code which will show all the running container in your computer or you can type "docker ps" in your terminal which will show all the running containers.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjyhHPZfIuASTa4ni0KkBdiYcF-CdMgBLRMEyM6nio8-mBQ9QhtWlIezJbI9ITIlKVMbiGu6UQmfOfoViuCjCECv3dQglktb-yB8H09YeaAlkGGVfCOXLlQjAku6_hFtDS76pC8qHVZDS05uvncGLV8YswQaycP6JZCNRl6JHRsbmT_8AkwMxtuOd_zmZW8=w662-h235)

Now you can open command palette in VS CODE, either you can press Ctrl + Shift + p on your keyboard or go to View --> Command Palette

![](https://blogger.googleusercontent.com/img/a/AVvXsEgwAq-ads521420WXiE28xOF46XxxcDc70TLK1iF9RpNmT-e9WuRC_o5xBwbfGXHh24kFNABF3y_bvK0CyUJt7w8q0l_e2s4SIGHWNPLPGbQpevvDCgl18B4lavd2JGK1ZOnkmLhxnx3BP8MuN98_H4XLtoOXCEOMPZEIrC8sAuppLiFAlVF43wOoKHynGL=w666-h435)

In command palette type AL: Go!

![](https://blogger.googleusercontent.com/img/a/AVvXsEhdUatnANjatLTg_SR-X34p3GBgLeDsIGvNtRX1leVd9buIThKDRKsALZ8qmeZr9bO-oGkf5Z6Bzj_BJM0yPaeafAQ2eR3IEnnLhPefKeq5tdWg2nc_uGC28NM7kxvziaACG_G0QLBXDbaMfl6TV375vqL4exq74QGR3vjiwfSNaDIF5YURKdMIlqXTq8k7=w605-h144)

After clicking on it, it will ask for a path, choose the path where you want to save your project.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjmb1lwaWsf6suK2e3FkFG56yvAI_Ed94wHtKxUPOkCqQIDv65dq_553Wlg7VE0ois4ZiLaA_7fQfp3Y129e1K5MJz5nyLQlBMTrO8GBEUqNnwGx8HScc_ykIFzhhWwMSia6m0mGIYdflxCY3oVujhtzsxd2sC2eyc7_DoE_tQD3J5Vu5bLVJ_0Nermtiw3=w650-h122)

Later it will show this pop-up here you need to choose the business central version, the version to which you want to develop extension.

After choosing the version, it will ask you to choose the server

![](https://blogger.googleusercontent.com/img/a/AVvXsEh3OBI9-dgbzlCum_Ob51HjfKsIXTFbbSqQePmbbZakK4oHC5ejHp-mISls6dTdO8lnEgEsyNdTJZ7kYVDVAy7LORcpceHFNNrpL5k6o4udy0_JVNZT51tAT67Qvcg-RzjNU7-voF5ZEs1kYWWXMpF8BFVhCP1tjgb5jvJYLFWcty6NpHXNpsFZSdGqlPkN=w785-h169)

If you are using SaaS environment/ Sandbox environment, you can choose Microsoft Cloud Sandbox, if you are using local host or local containers you can choose your own server.

Now the project is created,

![](https://blogger.googleusercontent.com/img/a/AVvXsEhT0ZKdMeFZPqhwrbE_V3w5KUJItiv1l9u-d7Ryyc0qi5xOpZVkEUQF_0VM6kdU1nvHchpW1597LvNqMIT0GipXNHL1c8nGSQ8i_yZ25vDCXdGQivxZZMrD51RPJWIyhB259_zFYPtSOaBsqJDg1wcvgRJLSzbcbs8NoI3RZatd1hfkMzom__ZwK-YDtjPI=w679-h146)

it will have the file HelloWorld.al which is a file create which is created as an example, you can delete this file and start crating your own files.

The app.json file describes the configurations of the app/extension. You can find more information about app.json file in my other blog [app.json](https://techwithdas.blogspot.com/2023/09/appjson-in-business-central.html).

![](https://blogger.googleusercontent.com/img/a/AVvXsEjf8P7TXo9vBUVlGF7aMLAzIzggysgM8rfs7oDcc46dSBW5qZQDypsR-SXTTAcOnamcGfIexvsR46a4eRkQm5Xr6swFW4UVfBK8xr1veK9jFbf0T1FA_djZjlciXVoHDUYM8kCD8eLWXCZuS0VYOcJ-dzVTEpazVhes1OlRCupapriqXjHm4G8o4011QVd3=w290-h331)

The launch.json file contains configurations of the server. You can find more about launch.json in my blog about launch.json [Launch.json](https://techwithdas.blogspot.com/2023/09/launchjson-in-business-central.html)

![](https://blogger.googleusercontent.com/img/a/AVvXsEjDKtP3hKHMs9sJhc0pv0VuyVRyHheB4KhcRip3uqUGWeYGg2T0LNRq52fSEfdiyn-xc396Jqs4EccQ5nzeVVdS1Rdwiw1oSTa8S2oT1QvdCcshu_PgAF1F9DtsyxN5yCL_zI9X8wyHIAGQWDF2umTAupmrRm3blSbmxSP7g2Rrqg4UwGTLlRiF48QFlwfI)

Give the container name which you created as server name, give the instance.

Now you need to download the symbols from BC servers, these symbols are important because we are building applications on top of Business Central. You can find more about this in my Project structure of AL Blog

To download symbols you can open command palette and type Download symbols

![](https://blogger.googleusercontent.com/img/a/AVvXsEghofkaq7qnKdIGpVqNbMnOA4kcHCLILWeyk_9cqZ5xtTJPP_fcJIpW6RA4rOnQEh4SGCtXfzOahpePhZ3biDEx_1cw1O10Eo0eOMHUVL_c_GG3gbxBwJUk3-ewwSoRsxlb9egg4eo2pyYxjGohVU92el4U2Olo0BFDDeV4XoJYk20OGOh1PPiWOT6ZANMe=w619-h108)

After downloading symbols from the server, you are ready to develop your first extension✌️
