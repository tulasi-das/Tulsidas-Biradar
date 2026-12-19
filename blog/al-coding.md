---
layout: post
title: "AL Coding"
date: 2023-10-06
read_time: "2 min read"
original_url: "https://techwithdas.blogspot.com/2023/10/language-is-programming-language-which.html"
---

AL(Application Language) is a programming language which is used to build extensions on top of business central. Business Central is an ERP(Enterprise Resource Planning) software which contains different modules like finance, purchase, production, HR etc.

AL Programming language is an object based language, that is all the operations are done on objects or by using objects.

Some of the objects in AL programming Language are Tables, Pages, Reports, XML ports, Codeunits, Queries, Enums etc.

![](https://blogger.googleusercontent.com/img/a/AVvXsEh2QwCw38laueso9USIGCArkOrB6mZCf5yOvxZX3itb-4JzPul7kWTq6Wu2NF4kL_wXCbCOoisx8tpFql5pQY6Et3uoUvjwUnPsFKSW6tmdVibe3dZBCM8YoudlnJpMcE1erXCZF814-r_jobzZhdKmFItolBV7422PO0AJluhGzn8X7mpvgBdTVc9rYJSK=w751-h326)

Business Central UI's are called as pages, each page will have a table, the pages show the data that is stored in the table.

Depending on the type of page you are creating the UI of the page will be defined. The above mentioned page Purchase Order is of type Document.

The following page is of type list, this will show all the purchase orders in the form of records.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjoPu_F_sb0qGh0eaFTAE3TlHuXu9dtmZG-O_zFzhvrXENlQ2P7TaU3MxWWc5qQCSXLrymJUbtVGOWXBTS_nKLI8J4UbyV8adPKyTmdrHBX_EPnEN_KCOXnu8tOubXBK6ArxtGVwy-qoK6lBWp-0uO_fGu2JD5qTk9C2uk_xfLIgvf16PaXH_8L3UM8u0xG=w487-h228)

To create a page in your custom extension, that is to show the data, we need table. The table is usually composed of fields, keys(to uniquely define each row in a table), table triggers, field triggers.

Usually we write all the custom logic in codeunits.

To create a table, first you need to create new file in your project, give a name to your table and end it with .al extension.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjlkPVDw1A4ZT0ULmfsePHNEhVT3UjUKtsdcnXpuzZxvhg8R2IxtjATVZIV5MASwBB51dhqbSNIHI7_CaspzsCbwbOHrXKDjNa8vBx5cfTdgNK21ml-KyKxb-uqGAiI4sbd37AEgYn2E02EXjN5_ZR1Iw_cA7vqzaParmgDyumoWQ1RBdMek19DfILjHviw)

To start writing code you can type ttable then it will give you the whole template to create the table

![](https://blogger.googleusercontent.com/img/a/AVvXsEigAWVY-snUWDNR4nCOUx8oSzIrzFz5J7tvDNss32rqp1cUBtN7Ar2it4CbydhO699R8v36vTyIksByRQ954cjGdgr_9xpbD488A82erEsrkkZa3TE2mR56jdjTJQa_5x4hgl_4kfUEickgZd1KXmjqzejAHpY01ftqbUNAVvuzRpMOVU5kkv6cKKxEDL_P=w638-h516)

The following image shows an example of the table

![](https://blogger.googleusercontent.com/img/a/AVvXsEgHOgcIZin5sb1277sFYucZ68_6d063k5hMb8OfWJpoUIv5L7_TyNmvX79qUkcaEOLPMnvWoljYgBnM8JlcQG0f_agiL3Erdg1Es4LCDy9vn4k4ZLT5JE8cgzY4JU6Zf1UpgcFrsZEbJbT_9PEuZ6NDXWwqc568U-oX45qb3aLLTQnWxD8vGhZN7hd5rhZo=w381-h444)

Fields can contain their own triggers

![](https://blogger.googleusercontent.com/img/a/AVvXsEiUlwRibix-akOWLulC_7YvRh5sdrHxZEXfxvru9ZJHnvgIemc6n0H1l0gDqqRl-vblFavpEbrFeAclxXfFmbP3RsCfQqR46GQmTDReo9jWBbS_Yiy7jIUxJ9jS1BK9lmxhtrEtGXkyjax_V5ECkPjTcgNsfV6deDFVPbNNF_VVpISqsPHtUkWGtglrAGC_)

Pages in AL can be created the same way we created tables, but pages use tables.

To create a page you can type tpages then it will give template, by using that template you can create a page.

The following image shows the page and different components of a page.

![](https://blogger.googleusercontent.com/img/a/AVvXsEgfCCjLBgI8xqCH0HfYOYpcOTt8labR3AOEmRo-psUIUcLfUdXiM5kJ1w7781vsFYytDdrmNpOpUcsUkldOC0Rkvl6tq10H_rBKkVzot1mcKCrT6urru_Oc4aHrsTgyCgudbH_tfBjgZZXXbSYBKCVRwdnAuly7HvKm3MJpd2viuz-a4TbP8_VsFVTzHapK=w466-h354)

Page fields can have their own field triggers

Writing custom logic in Codeunits:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiTrDBxivfeW4NEM-FrLums4gBq2e7vDDWTFcgR8KwLmHq9xZMSiFfxTs6qS1jKn4lxAYGPjxRlnAcBYdMXFyOQizTBLKmdI8Rfvrq_YdemqB2nzYS_JDYjjPxxekM0fT5nMLor5tFnWmZst5Tw2GM3pF2asEhUPXhAXvkURQyyxkqfltvYYBI1ZEImpezj=w460-h292)

![](https://blogger.googleusercontent.com/img/a/AVvXsEg-euygM18G-d5XwbS3Me7deJ4U39fy5NoopEJjN0AsS749JZJCZ-z_Ozm2ETFAMFuEmmnsMZxKcCQDqVJIKzc4A_o4hUbqnrDalsRrNnIkDu0-2EdpnsVNgVuBWl2NgG4xFzkl00kWFBmfuD57dhyqArc9qJxrowRR3PjoN1w3PfX4GkooY9JKnFp3xVVN=w475-h245)
