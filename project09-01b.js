"use strict";
/*    JavaScript 7th Edition
      Chapter 9
      Project 09-01

      Project to read field values from a query string
      Author: Tshegofatso Mailula
      Date:   

      Filename: project09-01b.js
*/
document.addEventListener("DOMContentLoaded", function () {
      let query = location.search.slice(1);
      query = query.replace(/\+/g, " ");
      query = decodeURIComponent(query);
      let cardFields = query.split("&");
      console.log(cardFields);
});
