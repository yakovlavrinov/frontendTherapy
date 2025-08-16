import styles from './CategoriesSidebar.module.scss'

const categories = ["HTML", "CSS", "JS", "TS", "React", "Redux", "MobX", "Next"];

export const CategoriesSidebar = ({activeCategory, setActiveCategory}) => {
    
    return(
        <aside className={styles.sidebar}>
        <h2 className={styles.sidebarTitle}>Категории</h2>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
            //   setCurrentIndex(0);
            //   setSelected(null);
            //   setAnswers(Array(questions.filter((q) => q.category === cat).length).fill(null));
            }}
            className={`${styles.categoryButton} ${activeCategory === cat ? styles.activeCategory : ""}`}
          >
            {cat}
          </button>
        ))}
      </aside>
    )
}

