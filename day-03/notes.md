# Day 3

_Due date: 2026-12-21_
_Completed: 2026-12-20_

I had a good idea for this one as soon as I saw it:

 - turn the map into a 2d array
 - move through a row until you find a tree
 - keep going in that row until ou find the next tree
 - measure the distance between the two trees
 - check to see if there's two more trees the same distance down

Seemed to work, not much more to say.

I did think it would be fun to try and guess what part 2 of each day will bring. Day one should have been pretty obvious, just part 1 but backwards. I never would have guessed day 2's though.

For this, I've got a few ideas, but I don't wanna hedge. I'm gonna say the map will be divided into sections, and I need to figure out which section has the most square in, ie: find the afforestation sections.

Time to take a look...

I wasn't even close.

So the squares don't have to be grid aligned. My first thought was trigonometry, but then that's my first answer to most problems - break out the ol' SOH|CAH|TOA.

But then I realised I don't need to know angles, just the difference between two trees in both the x and y dimension, and translate that for the other 2 trees.

Get the x y of each tree, and iterate through, finding the x and y distance to every other tree after that one, then use that to see if there are other trees in the right place.

Mostly worked, just had to ensure I didn't double count, by making sure I only checked in a clockwise direction. I'd already half got there by only looking at trees that come after the current on in the list, I also needed to make sure the X distance is greater than 0 (not moving backwards)
