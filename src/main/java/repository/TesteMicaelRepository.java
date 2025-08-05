package repository;


import entity.TesteMicael;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TesteMicaelRepository extends JpaRepository<TesteMicael, Long> {
    // Você pode adicionar métodos customizados aqui, ex:
    // List<TesteMicael> findByNome(String nome);
}