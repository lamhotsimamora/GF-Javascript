<?php

if (isset($_GET['p']))
{
	$page = htmlspecialchars($_GET['p'], ENT_QUOTES, 'UTF-8');

	echo "ABOUT PAGE ".$page;
}
else
{
	echo "Parameter is nothing";
}
