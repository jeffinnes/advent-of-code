from collections import Counter

with open('inputs/day1-input.txt', 'r', encoding='utf-8') as inputFile:
  """ Part A """
  input = inputFile.read()
  ids = input.splitlines()
  counts = Counter(ids)
  topThree = counts.most_common(3)

  print(topThree)

  partAAnswer = 1

  for item in topThree:
    partAAnswer = partAAnswer * int(item[0])

  print('Part A Answer: ', partAAnswer)

  """ Part B """
  bottomThree = counts.most_common()[-3:]

  print(bottomThree)

  partBAnswer = 1

  for item in bottomThree:
    partBAnswer = partBAnswer * int(item[0])

  print('Part B Answer: ', partBAnswer)
