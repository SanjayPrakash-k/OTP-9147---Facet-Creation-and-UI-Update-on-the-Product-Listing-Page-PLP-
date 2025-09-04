const { after } = require("underscore");

define(
	'JJ.Facet.Facet'
,   [
		'Facets.Browse.View',
		'Facets.FacetedNavigationItem.View',
		'jj_facet_facet.tpl',
		'jj_facet_navigation.tpl'
		
	]
,   function (
		FacetBrowseView,
		FacetedNavigationView,
		FacetBrowseTpl,
		FacetNavigationTpl
	)
{
	'use strict';
	
	return  {
		mountToApp: function mountToApp (container)
		{
			FacetBrowseView.prototype.template = FacetBrowseTpl;
			FacetedNavigationView.prototype.template = FacetNavigationTpl;
		}
	};
});