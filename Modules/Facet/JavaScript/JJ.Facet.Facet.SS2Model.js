// Model.js
// -----------------------
// @module Case
define("JJ.Facet.Facet.SS2Model", ["Backbone", "Utils"], function(
    Backbone,
    Utils
) {
    "use strict";

    // @class Case.Fields.Model @extends Backbone.Model
    return Backbone.Model.extend({
        //@property {String} urlRoot
        urlRoot: Utils.getAbsoluteUrl(
            getExtensionAssetsPath(
                "Modules/Facet/SuiteScript2/Facet.Service.ss"
            ),
            true
        )
});
});
