sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("demo.demo4.controller.DetailView", {
    onInit: function () {
      this.getOwnerComponent()
        .getRouter()
        .getRoute("detail")
        .attachPatternMatched(this._onRouteMatched, this);
    },

    _onRouteMatched: function (oEvent) {
      var sInvoiceId = oEvent.getParameter("arguments").invoiceId;
      var oModel = this.getView().getModel("invoice");
      var aInvoices = oModel.getProperty("/Invoices");
      var iIndex = aInvoices.findIndex(function (oInvoice) {
        return oInvoice.id === sInvoiceId;
      });

      if (iIndex === -1) {
        MessageBox.error("Invoice not found.");
        this.onNavBack();
        return;
      }

      this.getView().bindElement({
        path: "/Invoices/" + iIndex,
        model: "invoice"
      });
    },

    onSave: function () {
      this.getView().getModel("invoice").refresh(true);
      MessageToast.show("Invoice changes saved.");
    },

    onApprove: function () {
      this._updateStatus("Approved");
    },

    onReject: function () {
      this._updateStatus("Rejected");
    },

    _updateStatus: function (sStatus) {
      var oContext = this.getView().getBindingContext("invoice");
      var oModel = this.getView().getModel("invoice");

      if (!oContext) {
        MessageBox.error("No invoice is bound to the page.");
        return;
      }

      oModel.setProperty(oContext.getPath() + "/status", sStatus);
      oModel.refresh(true);
      MessageToast.show("Invoice " + sStatus.toLowerCase() + ".");
    },

    onNavBack: function () {
      this.getOwnerComponent().getRouter().navTo("RouteMainView");
    }
  });
});
