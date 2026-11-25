{
  const tasks = [
    {
      content: "utworzyć listę zadań",
      done: false,
    },
    {
      content: "ukończyć tworzenie listy zadań",
      done: false,
    },
    {
      content: "zjeść kanapkę",
      done: true,
    },
  ];

  const render = () => {
    let htmlString = "";

    for (const task of tasks) {
      htmlString += `
        <li ${task.done ? "style=\"text-decoration: line-through\"" : ""}>
          ${task.content}
        </li>
      `;
    }

    document.querySelector(".js-tasksList").innerHTML = htmlString;
  };

  const addNewTask = (newTaskElement) => {
    tasks.push({
      content: newTaskElement,
    });

    render();
  }

  const onFormSubmit = (event) => {
      event.preventDefault();

      const newTaskElement = document.querySelector(".js-newTask").value.trim();

      if (newTaskElement === "") {
        return;
      }

      addNewTask(newTaskElement);
    }

  const init = () => {
    render();

    const form = document.querySelector(".js-form");

    form.addEventListener("submit", onFormSubmit);
  };

  init();

}