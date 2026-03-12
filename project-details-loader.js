// Script para cargar dinámicamente el detalle del proyecto
document.addEventListener("DOMContentLoaded", function () {
  // Obtener el ID del proyecto de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get("id");

  // Si no hay ID, usar el proyecto 1 por defecto
  const currentProjectId = projectId ? parseInt(projectId) : 1;

  // Obtener los datos del proyecto
  const project = projectsData[currentProjectId];

  if (project) {
    // Actualizar el título de la página
    document.title = project.name + " - Detalle del Proyecto";

    // Actualizar breadcrumb
    const breadcrumbTitle = document.querySelector(
      ".breadcrumb-wrapper .page-heading h1",
    );
    if (breadcrumbTitle) {
      breadcrumbTitle.textContent = project.name;
    }

    // Actualizar imagen principal
    const mainImage = document.querySelector(".details-image img");
    if (mainImage) {
      mainImage.src = project.mainImage;
      mainImage.alt = project.name;
    }

    // Actualizar descripción del proyecto
    const projectDescription = document.querySelector(
      ".details-content:first-of-type p",
    );
    if (projectDescription) {
      projectDescription.textContent = project.description;
    }

    // Actualizar información del proyecto (sidebar)
    const projectInfoList = document.querySelector(".project-catagory ul");
    if (projectInfoList && project.projectInfo) {
      projectInfoList.innerHTML = `
                <li>
                    Cliente:
                    <span>${project.projectInfo.client}</span>
                </li>
                <li>
                    Categoría:
                    <span>${project.projectInfo.category}</span>
                </li>
                <li>
                    Ubicación:
                    <span>${project.projectInfo.location}</span>
                </li>
                ${
                  project.projectInfo.date
                    ? `
                <li>
                    Fecha:
                    <span>${project.projectInfo.date}</span>
                </li>
                `
                    : ""
                }
                ${
                  project.projectInfo.duration
                    ? `
                <li>
                    Duración:
                    <span>${project.projectInfo.duration}</span>
                </li>
                `
                    : ""
                }
                ${
                  project.projectInfo.budget
                    ? `
                <li>
                    Presupuesto:
                    <span>${project.projectInfo.budget}</span>
                </li>
                `
                    : ""
                }
                <li>
                    Compartir:
                    <span>
                        <i class="fa-brands fa-facebook-f me-3"></i>
                        <i class="fa-brands fa-instagram me-3"></i>
                        <i class="fa-brands fa-linkedin-in"></i>
                    </span>
                </li>
            `;
    }

    // Actualizar "Alcance del Proyecto"
    const scopeSection = document.querySelectorAll(".details-content");
    if (scopeSection.length >= 2) {
      const scopeTitle = scopeSection[1].querySelector("h3");
      const scopeText = scopeSection[1].querySelector("p");

      if (scopeTitle) scopeTitle.textContent = "Alcance del proyecto";
      if (scopeText) scopeText.textContent = project.scope;
    }

    // Actualizar "El resultado del proyecto"
    if (scopeSection.length >= 3 && project.results) {
      const resultsTitle = scopeSection[2].querySelector("h3");
      const resultsText = scopeSection[2].querySelector("p");

      if (resultsTitle) resultsTitle.textContent = "Resultado del proyecto";
      if (resultsText) resultsText.textContent = project.results;
    }

    // Actualizar features/características
    if (project.features && project.features.length > 0) {
      const featureLists = document.querySelectorAll(".list");

      // Distribuir features en las listas disponibles
      const featuresPerList = Math.ceil(
        project.features.length / featureLists.length,
      );

      featureLists.forEach((list, listIndex) => {
        list.innerHTML = "";
        const startIndex = listIndex * featuresPerList;
        const endIndex = Math.min(
          startIndex + featuresPerList,
          project.features.length,
        );

        for (let i = startIndex; i < endIndex; i++) {
          if (project.features[i]) {
            const li = document.createElement("li");
            li.innerHTML = `<i class="fa-regular fa-circle-check"></i> ${project.features[i]}`;
            list.appendChild(li);
          }
        }
      });
    }

    // Actualizar imágenes de galería
    const galleryImages = document.querySelectorAll(".row.g-4.pt-5 .thumb img");
    if (galleryImages.length >= 1 && project.image1) {
      galleryImages[0].src = project.image1;
      galleryImages[0].alt = project.name;
    }
    if (galleryImages.length >= 2 && project.image2) {
      galleryImages[1].src = project.image2;
      galleryImages[1].alt = project.name;
    }

    // Actualizar navegación Preview/Next
    if (project.preview) {
      const previewItems = document.querySelectorAll(".preview-item");

      if (previewItems.length >= 1) {
        const prevContent = previewItems[0].querySelector(".content");
        if (prevContent) {
          const prevTitle = prevContent.querySelector("h3");
          const prevText = prevContent.querySelector("p");
          if (prevTitle) prevTitle.textContent = "anterior";
          if (prevText) prevText.textContent = project.preview.title;
        }
      }

      if (previewItems.length >= 2) {
        const nextContent = previewItems[1].querySelector(".content");
        if (nextContent) {
          const nextTitle = nextContent.querySelector("h3");
          const nextText = nextContent.querySelector("p");
          if (nextTitle) nextTitle.textContent = "siguiente";
          if (nextText) nextText.textContent = project.preview.next;
        }
      }
    }

    // Actualizar enlaces de navegación Preview/Next
    updateNavigationLinks(currentProjectId);
  }
});

// Función para actualizar los enlaces de navegación
function updateNavigationLinks(currentId) {
  const previewItems = document.querySelectorAll(".preview-item");
  const totalProjects = Object.keys(projectsData).length;

  // Calcular IDs anterior y siguiente
  const prevId = currentId > 1 ? currentId - 1 : totalProjects;
  const nextId = currentId < totalProjects ? currentId + 1 : 1;

  // Convertir preview-item en enlaces clicables
  if (previewItems.length >= 1) {
    previewItems[0].style.cursor = "pointer";
    previewItems[0].onclick = function () {
      window.location.href = `project-details.html?id=${prevId}`;
    };
  }

  if (previewItems.length >= 2) {
    previewItems[1].style.cursor = "pointer";
    previewItems[1].onclick = function () {
      window.location.href = `project-details.html?id=${nextId}`;
    };
  }
}
