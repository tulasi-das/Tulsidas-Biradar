---
layout: post
title: "Debugging in Business Central"
date: 2023-10-05
read_time: "4 min read"
original_url: "https://techwithdas.blogspot.com/2023/10/debugging-in-business-central.html"
---

We all at certain point in development need to debug the AL Code. Debugging is useful in finding the bugs in our code, by doing debugging we can analyse the code step by step.

Usually like any other programming language AL language also contains functions(procedures), variables. Since AL programming is an object based language we have records, tables, pages etc which contains fields, these fields will have certain values.

Table: In business central table holds all the data.

Record: Each row in table is called as record.

Page: UI which shows the data which is in the table.

Report: This object is used to generate reports which will have comprehensive data.

Codeunit: This object is used mainly to have logic(code) inside it.

To start debugging we need to first understand about breakpoints, a breakpoint will be set on a specific line of code, which will stop execution of code at that line while debugging. We can start analysing the code from this point.

Breakpoint is set at line 12

![](https://blogger.googleusercontent.com/img/a/AVvXsEi1bSJ3nDQy6p2Nx7PC7Jmwr5lU1FV66bEQONPAxsaxE3dNSnOuHXBZcY7-6I5e6zMLCLAtSJxh6e1zAwSg4PlwGyKvquwqJFXBEw9PoHceB6nH6LSEQMyI5f4lonn21_lruEIBoQhzO8sR907cXloeBXP-glelO7pRlUlgw3VobD8m19zBbjz2Db5tLCeI)

To start debugging we can open command palette (Ctrl + Shift + P)

![](https://blogger.googleusercontent.com/img/a/AVvXsEh90Za2QWaEbiw0zkPxvpCGBNLc1d4Q4Kyx6kz1lcVd1BRAWcFHcd1NgsfZWIPMnPesEN4-Y0ecDhMoNuEWm36N3K_jnBim6hGpTbjakfWFKCM6jeXlManb3Q9Lzcadkkf5s0YIVgvqRk5BxGAd8N5HJZP5yZcsBEKOAqq_tHmSfuEGLMfWe7xrj8bhXorX)

When you select publish without debugging, this will only publish extension to the BC server and you won't be able to debug the code

When you select debug without publishing, this won't publish your app(I,e if you have added any new changes in the code it won't consider them) and debugging will be started.

When you select Publish with Debugging, this will publish the latest app(if you have any new changes) to the BC server and starts debugging.

When you select Rapid Application Publish without debugging, this will only publish your app to the BC server and you won’t be able to debug it. The main difference between rapid application publish and normal publish is that when we choose Rapid Application Publish it will compile the objects which has new changes and use the rest of the objects without compiling again. When you have large number of files in your project this type of publishing is very useful.

When you select Rapid Application Publish with debugging, this will rapid publish the app and starts debugging.

You can also use shortcut directly.

Once you start debugging your AL application in VS Code we can see the following like interface

![](https://blogger.googleusercontent.com/img/a/AVvXsEjxAuPqYAyNLyu_So54_G6WXGfVbV9uScTkXATrvWNFm5nnVFBLOGLMn6vYsPdeBaVcoHdlEEEK3vcn1u6KXi30XvRj9c5SeUk8MhtG2WWvwpE20_tYKQgl6__xn16A09tgrw1z7J7U2LbRHJcOb8NgR-f5IcciWwzC2IbNfmKeGj1B1DE9Fu81FLSt-PY-=w642-h332)

Continue: When you press continue it will stop at the next break point in the process of execution.

Step Over: When you click on step over it will execute the current line of code(this code can be a function call, it will execute all the code) and goes to the next line of code.

Step Into: When you click on step into if the current line of code contains a function call then it will go inside that function, for example in the above image at line 12 we have a function call I,e we are calling the function CheckItemIsBlocked so if you press step into, it will go inside the function CheckItemIsBlocked

Example:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhNvqf2NFieortbQe3ZGabck3OvaHs3fziZTOH8-O1TNHCbu0aB0U8-vosswHpncEzFFG5F681XhUBJRCmowvBXumtFjAVTE5XBz2TUmddth6jG3qYY6QFTd_teeVUu_FfL0qB92VTVV9zt1ZgcjpZ0aUfqz8kcAE4KAHWL78fgsZsIJt9zD_2MwpM-6x88)

![](https://blogger.googleusercontent.com/img/a/AVvXsEjOwOHZ73buDixycu6qWz_-yO0nhVGyiBQ3Ie4FL_H_0A6oQaQ-8T1OPO-MyTsiNxOiqjPBywokApc5uNA95LJjcaDgykyx8Clc_gKkKr_IlNZOkgg7P9HvEeRdZ9jnqBl9OkJHMVOkKspI2rqbCugS4f9gkBb5i1ri_Q2QunlFqhy93kG3q6X_9np2ektO)

Now the debugger is inside the function CheckItemIsBlocked

Step out: When you do step out it will execute all the logic inside the current function and goes to line of code from where it is called.

Example: After clicking on step over

![](https://blogger.googleusercontent.com/img/a/AVvXsEhJFphJ9S1B2o7zwKEqoMUlAtEAgRxVTNVs_rQBrGdSl408sdKxakBPjZo6xkyJ5KipUCTbtJadAKhGMwmI7cO69P3sgT0g5dreKtBQ4fx9XTO_PGWzfqI8lykjWrWm8CrTIqsV8qttXtCDyTeUU5_BsWhNcxwNms7BRN5VoCocNGX7S9SbERkOFjNLixVS)

The debugger came back to line 12 where the function call was done. Now if you do step into it will go to next line because line 12 is already executed when did step into for the first time

Restart: This will restart the debugging session

Stop: This will stop the debugging

In the first image on the left side we have Variables, Watch, Call Stack, Breakpoints.

Variables: In AL Programming language we can have local and global variables. The variables which are global to the whole object can be seen in Global section, the variables which are local (I,e declared inside the function) if the debugger is inside a function we can see all the local variables of this function in local section. The variables related to BC database can be seen in Database Statistics.

Watch: If you do add to watch to any variable or record that will be shown in watch section

![](https://blogger.googleusercontent.com/img/a/AVvXsEgN7A7dgrBna34sPWVlaipK_qCMhgEsMqHamf1EUeJaaMi54jODemB-2naUXE7Qgv_3DKlL_n8qL6RoqaoMsPIOmSRdH-V-hlTJ_lEBWxJV9mfJuSBSJ0EUDkXI-PZ951V0tmEuqR1IYvyWWN_Ks737wuKY8zKawRld6NUGWr3sA29_JDiJxUZvqgxQNVzW)

![](https://blogger.googleusercontent.com/img/a/AVvXsEi3OjWQIWgTaL0S8xZIzNSGtFsldYKSio7pAbN3bGR3ylzJV3Vi36KVWpT3yQHUOY_wixAcphgi_pQDAdSCdh6Mj3i3IcLurPOaB8874flD0sAGILQ9KHI-Cd9rdMqUF9rYJe0XHfuXboyTPlfLUNQnlPdHz-AfyxYPWtIWnAuM0APW-CsZWTnrwqCh4o7I)

Call Stack: Call Stack the contains all the function call till the current line where the debugger is

![](https://blogger.googleusercontent.com/img/a/AVvXsEhDFy3S-Isp1LzMGXJ6wqAiv8xjEYJSLR1u0WYqNETB57fA_gFCBp70zuYm6tirVRj-r3v1ITyuhe7rxsVWPFW866IHKOHoZ3UCgucie1hCZo4tOKqktX_hEhfwg8MdtYwTI1i9RGzU_tJEUdvWSHiXJaNFaT_S1oBA906_IQ4p4heDmjwmdNWTpIpelTQt)

In the above image the first function call is done from OnafterValidate Trigger to the function CheckItemIsBlocked.

BreakPoints: This will show all the break points that we have set in the current project.
