#!/bin/zsh

for i in {1..1000000}
do
	echo "This is a very large file which we want to read from NODE JS and send it in the response."
done > large-file.txt
