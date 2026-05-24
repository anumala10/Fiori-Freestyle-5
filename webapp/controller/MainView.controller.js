sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("demo.demo4.controller.MainView", {
        onInit() {
        },

onSearch: function (oEvent) {
      var sValue = oEvent.getParameter("newValue");
      var aFilters = [];

      if (sValue) {
        aFilters.push(new Filter({
          filters: [
            new Filter("id", FilterOperator.Contains, sValue),
            new Filter("vendor", FilterOperator.Contains, sValue)
          ],
          and: false
        }));
      }

      this.byId("invoiceTable").getBinding("items").filter(aFilters);
    },

onSelectInvoice: function (oEvent) {
      var oItem = oEvent.getParameter("listItem");
      var oData = oItem.getBindingContext("invoice").getObject();

      this.getOwnerComponent().getRouter().navTo("detail", {
        invoiceId: oData.id
      });
    }

    });
});