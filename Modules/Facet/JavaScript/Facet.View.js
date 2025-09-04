// @module JJ.Facet.Facet
define('JJ.Facet.Facet.View'
,	[
	'jj_facet_facet.tpl'
	
	,	'JJ.Facet.Facet.SS2Model'
	
	,	'Backbone'
    ]
, function (
	jj_facet_facet_tpl
	
	,	FacetSS2Model
	
	,	Backbone
)
{
    'use strict';

	// @class JJ.Facet.Facet.View @extends Backbone.View
	return Backbone.View.extend({

		template: jj_facet_facet_tpl

	,	initialize: function (options) {

			/*  Uncomment to test backend communication with an example service
				(you'll need to deploy and activate the extension first)
			*/

			// this.model = new FacetModel();
			// var self = this;
         	// this.model.fetch().done(function(result) {
			// 	self.message = result.message;
			// 	self.render();
      		// });
		}

	,	events: {
		}

	,	bindings: {
		}

	, 	childViews: {

		}

		//@method getContext @return JJ.Facet.Facet.View.Context
	,	getContext: function getContext()
		{
			//@class JJ.Facet.Facet.View.Context
			// this.message = this.message || 'Hello World!!'
			return {
				// message: this.message
			};
		}
	});
});
