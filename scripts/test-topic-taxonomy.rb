require 'minitest/autorun'
require 'yaml'
require_relative 'lib/topic_taxonomy'

class TopicTaxonomyTest < Minitest::Test
  def setup
    @registry = WebsiteTopics::Registry.new(YAML.load_file('site/_data/topics.yml'))
  end

  def test_aliases_share_one_canonical_id
    %w[CNN CNNs convolutional-neural-networks].each { |name| assert_equal 'convolutional-neural-networks', @registry.resolve(name) }
    assert_equal 'artificial-neural-networks', @registry.resolve('  ARTIFICIAL   Neural Networks ')
    assert_equal @registry.resolve('ANNs'), @registry.resolve('Artificial neural network')
  end

  def test_parent_filters_include_descendants_but_not_siblings
    cnn = @registry.expand(['CNN'])
    assert_includes cnn, 'artificial-neural-networks'
    assert_includes cnn, 'machine-learning'
    refute_includes cnn, 'transformers'
    assert_includes @registry.expand(['Transformers']), 'artificial-neural-networks'
    refute_includes @registry.expand(['ANNs']), 'convolutional-neural-networks'
    refute_includes @registry.expand(['MEG']), 'eeg'
    refute_includes @registry.expand(['Foundation models']), 'transformers'
  end

  def test_labels_are_deduplicated_and_legacy_tag_routes_are_preserved
    record = { 'keywords' => ['CNN', 'CNNs'], 'tags' => ['M.Sc', 'Conf'], 'methods' => ['MEG and EEG'] }
    @registry.enrich(record, 'example')
    assert_equal ['Convolutional neural networks'], record['keywords']
    assert_equal ['M.Sc', 'Conf'], record['tags']
    assert_equal ['MSc', 'Conference'], record.dig('taxonomy', 'tags', 'labels')
    assert_equal ['M/EEG'], record.dig('taxonomy', 'methods', 'labels')
    assert_equal 'CNNs', record.dig('taxonomy', 'keywords', 'terms', 0, 'short_label')
    refute_includes @registry.metadata(['MEG'])['search'], 'EEG'
  end

  def test_empty_branches_do_not_create_dead_filter_options
    options = @registry.options(['CNNs'])
    assert_equal %w[artificial-intelligence machine-learning artificial-neural-networks convolutional-neural-networks], options.map { |t| t['id'] }
    assert_equal [0, 1, 2, 3], options.map { |t| t['depth'] }
  end

  def test_ai_neuroimaging_and_resource_groups_are_explicit
    assert_equal 'artificial-intelligence', @registry.resolve('AI')
    assert_includes @registry.expand(['CNNs']), 'artificial-intelligence'
    assert_includes @registry.expand(['Foundation models']), 'artificial-intelligence'
    %w[EEG MEG].each { |term| assert_includes @registry.expand([term]), 'neuroimaging' }
    %w[review open-source competition].each { |id| assert_equal 'Study types & resources', @registry.terms[id]['group'] }
    groups = @registry.options(%w[CNNs MEG review open-source]).map { |term| term['group'] }.uniq
    assert_equal ['AI & machine learning', 'Neuroimaging', 'Study types & resources'], groups
  end

  def test_unknown_terms_fail_with_record_context
    error = assert_raises(RuntimeError) { @registry.enrich({ 'keywords' => ['Made-up topic'] }, 'example.md') }
    assert_includes error.message, 'example.md'
    assert_includes error.message, 'site/_data/topics.yml'
  end

  def test_alias_collisions_missing_parents_and_cycles_fail
    base = { 'id' => 'a', 'label' => 'First', 'group' => 'Test' }
    assert_raises(RuntimeError) { WebsiteTopics::Registry.new('terms' => [base, { 'id' => 'b', 'label' => 'Other', 'aliases' => ['FIRST'] }]) }
    assert_raises(RuntimeError) { WebsiteTopics::Registry.new('terms' => [base.merge('parent' => 'missing')]) }
    assert_raises(RuntimeError) { WebsiteTopics::Registry.new('terms' => [base.merge('parent' => 'b'), { 'id' => 'b', 'label' => 'Second', 'parent' => 'a' }]) }
  end
end
