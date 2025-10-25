sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.demo.b70sapui56.controller.View1", {
        onInit() {
        },
        onSubmit: function () {
            var empId = this.getView().byId("Ip1").getValue();

            if (empId === "") {
                this.getView().byId("Ip1").setValueState("Error");
                this.getView().byId("Ip1").setValueStateText("Employee ID is Mandatory please fill it.");
            } else {
                this.getView().byId("Ip1").setValueState("None");
                //Data format validation here

                //length validation
                if (empId.length !== 10) {
                    this.getView().byId("Ip1").setValueState("Error");
                    this.getView().byId("Ip1").setValueStateText("Employee ID should be 10 digits");
                }
            }

            //Alphabet, Numeric, Alphanumeric Validations
            //Can be done using Regular expression.
            var empName = this.getView().byId("Ip2").getValue();
            var regExp = /^[a-zA-Z]+$/;  //Alphabet only
            //var regExp = /^[0-9]+$/;  //Numeric only
            // var regExp = /^[a-zA-Z0-9]+$/;  //Alphanumeric only
            if (!empName.match(regExp)) {
                this.getView().byId("Ip2").setValueState("Error");
                this.getView().byId("Ip2").setValueStateText("Employee Name should be Alphabets only");

            } else {
                this.getView().byId("Ip2").setValueState("None");
            }
        }
    });
});