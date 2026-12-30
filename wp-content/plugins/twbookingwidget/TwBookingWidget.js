function TwBookingWidget(options) {
    this.dateFormat = options.dateFormat;
    this.minimumNights = options.minimumNights;

    this.$form = jQuery("form.twbookingwidget");

    this.nightsSelector = jQuery("#nights-selector")[0];
    this.adultsSelector = jQuery("#adults-selector")[0];
    this.childrenSelector = jQuery("#children-selector")[0];
    this.infantsSelector = jQuery("#infants-selector")[0];
};

TwBookingWidget.prototype.init = function () {
    var minimumNights = this.minimumNights;
    var minArrivalDate = new Date();

    var minDepartureDate = new Date();
    minDepartureDate.setDate(minDepartureDate.getDate() + minimumNights);

    var $departurePicker = jQuery(".js-departure-datepicker").datepicker({
        showOn: "focus",
        dateFormat: this.dateFormat,
        minDate: minDepartureDate
    });

    var $arrivalPicker = jQuery(".js-arrival-datepicker").datepicker({
        showOn: "focus",
        dateFormat: this.dateFormat,
        minDate: minArrivalDate,
        onSelect: function () {
            var newMinDate = new Date(Date.parse($arrivalPicker.datepicker("getDate")));
            newMinDate.setDate(newMinDate.getDate() + minimumNights);

            $departurePicker.datepicker("option", "minDate", newMinDate);

            setTimeout(function () {
                $departurePicker.focus();
            }, 16);
        }
    });

    var self = this;

    var $errorModal = jQuery("#booking-widget-error");
    var errorMessage = document.getElementById("booking-widget-validation-message");

    var showError = (function () {
        return function (text) {
            errorMessage.innerHTML = text;

            $errorModal.dialog({
                modal: true,
                buttons: {
                    Ok: function () {
                        jQuery(this).dialog("close");
                    }
                }
            });
        };
    }());

    this.$form.submit(function (event) {
        if (!!$arrivalPicker[0] && $arrivalPicker[0].value === "") {
            showError("Please enter the arrival date.");

            event.preventDefault();
            return false;
        }

        if (!!$departurePicker[0] && $departurePicker[0].value === "") {
            showError("Please enter the departure date.");

            event.preventDefault();
            return false;
        }

        if (!!self.nightsSelector && self.nightsSelector.value === "Nights") {
            showError("Please enter the number of nights.");

            event.preventDefault();
            return false;
        }

        if (!!self.adultsSelector && self.adultsSelector.value === "Adults") {
            showError("Please enter the number of adults.");

            event.preventDefault();
            return false;
        }

        if (!!self.childrenSelector && self.childrenSelector.value === "Children") {
            jQuery(self.childrenSelector).find("option[value=\"0\"]").attr("selected", "selected");
            // showError("Please enter the number of children.");

            // event.preventDefault();
            // return false;
        }

        if (!!self.infantsSelector && self.infantsSelector.value === "Infants") {
            jQuery(self.infantsSelector).find("option[value=\"0\"]").attr("selected", "selected");
            // showError("Please enter the number of infants.");

            // event.preventDefault();
            // return false;
        }
    });
};
