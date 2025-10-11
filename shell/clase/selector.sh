#!/bin/bash
PS3="¿Qué base de datos quieres elegir? "
options=("Minifiv" "IVI" "Ividona" "Salir")
select opt in "${options[@]}"; do
  case $opt in
    "Minifiv") echo "Elegiste Minifiv"; break;;
    "IVI")     echo "Elegiste IVI"; break;;
    "Ividona") echo "Elegiste Ividona"; break;;
    "Salir")   break;;
    *) echo "Opción inválida";;
  esac
done
