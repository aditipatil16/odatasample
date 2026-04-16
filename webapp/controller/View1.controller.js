sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
    function (Controller) {
        "use strict";

        return Controller.extend("com.sg.training.crudodata.controller.View1", {
            onInit: function () {
                this._oODataModel = this.getOwnerComponent().getModel();
                this.onReadAll();

            },
            onReadAll: function () {
                var that = this;
                var oModel = this.getOwnerComponent().getModel();
                oModel.read("/Products", {
                    success: function (odata) {

                        var jModel = new sap.ui.model.json.JSONModel(odata);
                        that.getOwnerComponent().setModel(jModel);
                    }, error: function (oError) {
                        console.log(oError);
                    }

                });
            },

            onReadFilters: function () {

                var that = this;
                var oModel = this.getOwnerComponent().getModel();
                var oFilter = new sap.ui.model.Filter('Rating', 'EQ', '3');
                oModel.read("/Products", {
                    filters: [oFilter], success: function (odata) {
                        var jModel = new sap.ui.model.json.JSONModel(odata);
                       that.getOwnerComponent().setModel(jModel);
                    }, error: function (oError) {
                        console.log(oError);
                    }

                })
            },

            oReadSorter: function () {
                var that = this;
                var oModel = this.getOwnerComponent().getModel();
                var oSorter = new sap.ui.model.Sorter('Price', true);
                oModel.read("/Products", {
                    sorters: [oSorter], success: function (odata) {
                        var jModel = new sap.ui.model.json.JSONModel(odata);
                      that.getOwnerComponent().setModel(jModel);
                    }, error: function (oError) {
                        console.log(oError);
                    }

                })

            },
            oReadParameters: function () {
                var that = this;
                var oModel = this.getOwnerComponent().getModel();

                oModel.read("/Products", {
                    urlParameters: { $skip: 0, $top: 4 }, // skip: it skips from top, stop it will show top 4 records
                    success: function (odata) {
                        var jModel = new sap.ui.model.json.JSONModel(odata);
                        that.getOwnerComponent().setModel(jModel);
                    }, error: function (oError) {
                        console.log(oError);
                    }

                })

            },

            onReadKey: function () {

                var that = this;
                var oModel = this.getOwnerComponent().getModel();

                oModel.read("/Products(2)", {

                    success: function (odata) {
                        var jModel = new sap.ui.model.json.JSONModel({ results: [odata] }); //to bind to the table weneed to make this array /results is key to the array
                     that.getOwnerComponent().setModel(jModel);
                    }, error: function (oError) {
                        console.log(oError);
                    }

                })



            },
            
// 🔥 EDIT
onEdit: function (oEvent) {
    var that = this;
    var oModel = this.getOwnerComponent().getModel();

    var oButton = oEvent.getSource();
    var oRow = oButton.getParent().getParent();
    var oInputField = oRow.getCells()[3];

    if (oButton.getText() === "Edit") {
        oButton.setText("Submit");
        oInputField.setEditable(true);
    } else {
        oButton.setText("Edit");
        oInputField.setEditable(false);

        var oInput = oInputField.getValue();
        var oId = Number(oButton.getBindingContext().getProperty("ID"));

        oModel.update("/Products(" + oId + ")", {
            Rating: oInput
        }, {
            success: function () {
                that.onReadAll(); // refresh
            },
            error: function (oError) {
                console.log(oError);
            }
        });
    }
},


            onDuplicate: function (oEvent) {

                var that = this;
                var oModel = this.getOwnerComponent().getModel();
                oModel.setUseBatch(false);
                var oDuplicateData = oEvent.getSource().getBindingContext().getObject();
                oDuplicateData.ID = 100 + oDuplicateData.ID;
                oModel.create("/Products", oDuplicateData, {
                    success: function (odata) {
                        that.onReadAll();
                    }, error: function (oError) {
                        console.log(oError);


                    }
                })
            },
  
            onDelete: function (oEvent) {

                var that = this;
                var oModel = this.getOwnerComponent().getModel();
                oModel.setUseBatch(false);
                var oId = oEvent.getSource().getBindingContext().getProperty("ID");
                oModel.remove("/Products(" + oId + ")", {
                    success: function (odata) {
                        that.onReadAll(); //refresh the view
                    }, error: function (oError) {
                        console.log(oError);


                    }
                })

            },
            onItemPress: function (oEvent) {

    var oItem = oEvent.getParameter("listItem");
    var oCtx = oItem.getBindingContext();

    var sPath = oCtx.getPath(); 

    this.getOwnerComponent().getRouter().navTo("Object", {
        path: encodeURIComponent(sPath)
    });
}








        });
    });