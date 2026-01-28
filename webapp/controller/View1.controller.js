sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("example.routing.controller.View1", {
    
       onItemPress:function (oEvent) {
          
            const oItem = oEvent.getSource();
 
            
            const sPath = oItem.getBindingContext().getPath().replace(/\//g, "%2F");
 
            
            const oRouter = this.getOwnerComponent().getRouter();
 
           
            oRouter.navTo("detail", {
                productID: sPath
    });

}
  
    })
});