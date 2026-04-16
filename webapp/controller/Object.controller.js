sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("com.sg.training.odatasample.controller.Object", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("Object").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {

    var sPath = decodeURIComponent(oEvent.getParameter("arguments").path);

    this.getView().bindElement({
        path: sPath
    });
},
        onNavBack: function () {
    this.getOwnerComponent().getRouter().navTo("RouteView1");
}

    });
});