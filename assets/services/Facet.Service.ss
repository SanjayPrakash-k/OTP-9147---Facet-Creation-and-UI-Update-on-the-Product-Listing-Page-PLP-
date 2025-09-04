
function service(request, response)
{
	'use strict';
	try 
	{
		require('JJ.Facet.Facet.ServiceController').handle(request, response);
	} 
	catch(ex)
	{
		console.log('JJ.Facet.Facet.ServiceController ', ex);
		var controller = require('ServiceController');
		controller.response = response;
		controller.request = request;
		controller.sendError(ex);
	}
}